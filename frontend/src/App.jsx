import React, { useState, useEffect, useCallback } from 'react';
import GameCanvas from './game/GameCanvas.jsx';
import HUD from './ui/HUD.jsx';
import SOPModal from './ui/SOPModal.jsx';
import MiniMap from './ui/MiniMap.jsx';
import MissionTracker from './ui/MissionTracker.jsx';
import InteractionModal from './ui/InteractionModal.jsx';
import CertificateScreen from './ui/CertificateScreen.jsx';
import DPad from './ui/DPad.jsx';
import { ZONES, PLAYER_START, TILE_SIZE } from './engine/mapData.js';
import { PLANT_OBJECTS } from './game/plantObjects.js';
import { MISSIONS_LIST } from './game/missionsList.js';
import { MISSION_DATA } from './game/missionData.js';
import { sound } from './audio/soundEffects.js';

export default function App() {
  const [user, setUser] = useState({
    id: 'student-default',
    name: 'Trainee EHS Engineer',
    safetyIndex: 85,
    totalScore: 0,
    unlockedLevel: 1,
    completedLevels: [],
    badges: [],
    completedAt: null,
    certificateCode: null,
  });

  const [currentMissionIdx, setCurrentMissionIdx] = useState(0);
  const [completedObjectIds, setCompletedObjectIds] = useState([]);
  const [completedZones, setCompletedZones] = useState([]);
  const [playerZoneId, setPlayerZoneId] = useState(null);
  const [playerPos, setPlayerPos] = useState({ 
    x: PLAYER_START.x * TILE_SIZE + TILE_SIZE / 2, 
    y: PLAYER_START.y * TILE_SIZE + TILE_SIZE / 2 
  });
  
  const [isMuted, setIsMuted] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [showCert, setShowCert] = useState(false);
  const [certificate, setCertificate] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [nameInput, setNameInput] = useState('');
  
  // Modals
  const [activeSOPZone, setActiveSOPZone] = useState(null);
  const [activeInteractionObj, setActiveInteractionObj] = useState(null);

  // Load progress from backend
  useEffect(() => {
    fetch('/api/progress?userId=student-default')
      .then(r => r.json())
      .then(d => {
        if (d.user) {
          setUser(d.user);
          if (d.user.completedLevels?.length) {
            const zKeys = Object.keys(ZONES);
            const doneZ = d.user.completedLevels.map(lvl => zKeys[lvl - 1]).filter(Boolean);
            setCompletedZones(doneZ);
          }
        }
      })
      .catch(() => {});
  }, []);

  // Current active mission and target object
  const currentMission = MISSIONS_LIST[currentMissionIdx] || null;
  const currentTargetObject = currentMission ? PLANT_OBJECTS[currentMission.targetObjectId] : null;

  // Handle talking to a zone's Safety Officer NPC
  const handleEnterZoneNPC = useCallback((zoneId) => {
    sound.playClick();
    const zone = ZONES[zoneId];
    if (zone) {
      setActiveSOPZone(zone);
    }
  }, []);

  // Handle interacting with on-site equipment
  const handleInteractObject = useCallback((obj) => {
    sound.playClick();
    // Allow interacting if it's the current target object or to inspect any object
    setActiveInteractionObj(obj);
  }, []);

  // When player executes the physical on-site intervention in InteractionModal
  const handlePerformAction = (mission) => {
    setActiveInteractionObj(null);

    const isCurrentTarget = mission.id === currentMission?.id;
    if (!isCurrentTarget) return;

    // Update score and safety index
    const newScore = user.totalScore + (mission.scoreAward || 35);
    const newSafety = Math.min(100, Math.max(0, user.safetyIndex + (mission.safetyIndexAward || 5)));
    const newBadges = mission.badgeAward && !user.badges.includes(mission.badgeAward)
      ? [...user.badges, mission.badgeAward]
      : user.badges;

    setUser(prev => ({
      ...prev,
      totalScore: newScore,
      safetyIndex: newSafety,
      badges: newBadges
    }));

    // Record object completion
    setCompletedObjectIds(prev => Array.from(new Set([...prev, mission.targetObjectId])));

    // If final mission of a zone, mark zone completed
    if (mission.isZoneFinal) {
      const zoneId = mission.zone;
      const updatedZones = Array.from(new Set([...completedZones, zoneId]));
      setCompletedZones(updatedZones);

      // Sync to backend
      const levelId = Object.keys(ZONES).indexOf(zoneId) + 1;
      fetch(`/api/levels/${levelId}/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, bonusScore: 50 })
      })
      .then(r => r.json())
      .then(d => {
        if (d.user) setUser(d.user);
      })
      .catch(() => {});

      sound.playLevelComplete();
    }

    // Advance to next mission
    if (currentMissionIdx + 1 < MISSIONS_LIST.length) {
      setCurrentMissionIdx(prev => prev + 1);
    } else {
      // All missions completed!
      fetchCertificate();
    }
  };

  const fetchCertificate = async () => {
    try {
      const res = await fetch(`/api/certificate?userId=${user.id}`);
      const data = await res.json();
      if (data.certificate) {
        setCertificate(data.certificate);
        setShowCert(true);
      }
    } catch {}
  };

  const handleToggleMute = () => {
    const m = sound.toggleMute();
    setIsMuted(m);
  };

  const handleToggleMap = () => {
    setShowMap(v => !v);
  };

  // Keyboard shortcut M for map
  useEffect(() => {
    const onKey = e => {
      if (e.code === 'KeyM') setShowMap(v => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Forward D-pad keys to GameCanvas virtual keyboard
  const handleDPadKey = (code, pressed) => {
    if (window.__gameVirtualKey) window.__gameVirtualKey(code, pressed);
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (showCert && certificate) {
    return (
      <CertificateScreen 
        certificate={certificate} 
        user={user} 
        onBack={() => setShowCert(false)} 
      />
    );
  }

  return (
    <div className="game-container scanlines select-none">
      
      {/* 2D Canvas Plant Simulation */}
      <GameCanvas
        user={user}
        completedZones={completedZones}
        plantObjects={PLANT_OBJECTS}
        currentTargetId={currentMission?.targetObjectId}
        completedObjectIds={completedObjectIds}
        onEnterZoneNPC={handleEnterZoneNPC}
        onInteractObject={handleInteractObject}
        onPlayerZoneChange={setPlayerZoneId}
        onPlayerMove={setPlayerPos}
      />

      {/* Industrial Control Room Top HUD */}
      <HUD
        user={user}
        activeZone={playerZoneId}
        zones={ZONES}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onToggleMap={handleToggleMap}
      />

      {/* Active In-World Mission Tracker with Compass */}
      <MissionTracker
        currentMission={currentMission}
        targetObject={currentTargetObject}
        playerX={playerPos.x}
        playerY={playerPos.y}
        missionIndex={currentMissionIdx}
        totalMissions={MISSIONS_LIST.length}
      />

      {/* Plant Floor Mini-Map */}
      <MiniMap
        playerX={playerPos.x}
        playerY={playerPos.y}
        targetObject={currentTargetObject}
        completedZones={completedZones}
        activeZone={playerZoneId}
        visible={showMap}
      />

      {/* Virtual D-Pad for Mobile Touch Devices */}
      {isMobile && (
        <DPad onKeyChange={handleDPadKey} />
      )}

      {/* Initial Welcome & Trainee Onboarding Modal */}
      {showWelcome && (
        <div className="sop-overlay fade-in">
          <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-4xl mx-auto">
              🏭
            </div>
            
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-black text-slate-100 uppercase tracking-tight">
                Apex Industrial Complex
              </h1>
              <p className="text-xs font-mono text-amber-400">
                CH1400: Environment & Safety Engineering
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-left">
              Welcome, Engineer! You are conducting a complete on-site inspection of the manufacturing plant.
              Walk across the 6 industrial bays, inspect equipment, operate emergency controls, and ensure compliance with <strong>The Factories Act 1948</strong>, <strong>CPCB</strong> environmental norms, and <strong>BIS</strong> standards.
            </p>

            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Engineer Name (For Official Accreditation):
              </label>
              <input
                type="text"
                placeholder="Enter your name..."
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    const name = nameInput.trim() || 'Trainee EHS Engineer';
                    setUser(u => ({ ...u, name }));
                    fetch('/api/progress/name', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ userId: 'student-default', name })
                    }).catch(() => {});
                    setShowWelcome(false);
                    sound.playSuccess();
                  }
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-amber-400 font-medium"
                autoFocus
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1 text-left font-mono">
              <div>🎮 <strong>WASD</strong> or <strong>Arrow Keys</strong>: Move Character</div>
              <div>⚡ <strong>E</strong> or <strong>Space</strong>: Interact with Equipment</div>
              <div>🗺️ <strong>M</strong>: Toggle Plant Map</div>
            </div>

            <button
              onClick={() => {
                const name = nameInput.trim() || 'Trainee EHS Engineer';
                setUser(u => ({ ...u, name }));
                fetch('/api/progress/name', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ userId: 'student-default', name })
                }).catch(() => {});
                setShowWelcome(false);
                sound.playSuccess();
              }}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-amber-500/20"
            >
              Begin Plant Tour & Missions
            </button>
          </div>
        </div>
      )}

      {/* Safety Precautions / SOP Reader Modal */}
      {activeSOPZone && MISSION_DATA[activeSOPZone.id] && (
        <SOPModal
          zone={activeSOPZone}
          sopData={MISSION_DATA[activeSOPZone.id].sop}
          onAccept={() => {
            sound.playSuccess();
            setActiveSOPZone(null);
          }}
          onDecline={() => setActiveSOPZone(null)}
        />
      )}

      {/* On-Site Equipment Intervention Modal */}
      {activeInteractionObj && currentMission && (
        <InteractionModal
          targetObject={activeInteractionObj}
          mission={currentMission}
          onPerformAction={handlePerformAction}
          onClose={() => setActiveInteractionObj(null)}
        />
      )}

      {/* Course Completion Floating Banner */}
      {completedZones.length >= 6 && !showCert && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
          <button
            onClick={fetchCertificate}
            className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-widest shadow-2xl shadow-emerald-500/40 flex items-center gap-2 animate-bounce active:scale-95 transition"
          >
            🎓 Claim Your Official EHS Certificate
          </button>
        </div>
      )}

    </div>
  );
}
