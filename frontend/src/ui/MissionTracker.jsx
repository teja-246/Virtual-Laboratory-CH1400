import React from 'react';
import { Compass, Target, Navigation, CheckCircle2 } from 'lucide-react';
import { getObjectCoords } from '../game/plantObjects.js';

export default function MissionTracker({ 
  currentMission, 
  targetObject, 
  playerX, 
  playerY, 
  missionIndex, 
  totalMissions 
}) {
  if (!currentMission || !targetObject) return null;

  const targetCoords = getObjectCoords(targetObject);
  const dx = targetCoords.x - playerX;
  const dy = targetCoords.y - playerY;
  const distPixels = Math.hypot(dx, dy);
  const distMeters = Math.round(distPixels / 3.2); // approx 1m = 3.2px

  // Calculate compass angle
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = (angleRad * 180) / Math.PI + 90;

  const isNearby = distPixels <= 52;

  return (
    <div className="absolute top-16 left-4 z-20 pointer-events-none max-w-sm sm:max-w-md">
      <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-md space-y-2 pointer-events-auto">
        
        {/* Module & Mission step */}
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-amber-400 font-bold uppercase tracking-wider">
            {currentMission.moduleTitle}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            Step {missionIndex + 1} of {totalMissions}
          </span>
        </div>

        {/* Current Objective */}
        <div className="flex items-start gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
              {currentMission.title}
            </h4>
            <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
              {currentMission.instruction}
            </p>
          </div>
        </div>

        {/* Compass & Distance Navigator */}
        <div className={`p-2 rounded-xl border flex items-center justify-between text-xs transition ${
          isNearby 
            ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 animate-pulse'
            : 'bg-slate-950 border-slate-800 text-slate-300'
        }`}>
          <div className="flex items-center gap-2">
            <div 
              className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center transition-transform"
              style={{ transform: `rotate(${angleDeg}deg)` }}
            >
              <Navigation className="w-3 h-3 text-amber-400" />
            </div>
            <span className="font-mono font-medium">
              Target: <strong className="text-slate-100">{targetObject.name}</strong>
            </span>
          </div>

          <div className="font-mono text-[11px] font-bold">
            {isNearby ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                PRESS [E] HERE
              </span>
            ) : (
              <span className="text-amber-300">{distMeters} m away</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
