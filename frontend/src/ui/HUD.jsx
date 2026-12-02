import React from 'react';
import { Shield, Award, Activity, Volume2, VolumeX, Map } from 'lucide-react';

/** Game HUD overlay drawn on top of the canvas */
export default function HUD({ user, activeZone, zones, isMuted, onToggleMute, onToggleMap }) {
  const safety = user?.safetyIndex ?? 85;
  const score = user?.totalScore ?? 0;

  const safetyColor = safety >= 70 ? '#10b981' : safety >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="hud-overlay pointer-events-none select-none">
      {/* Top bar */}
      <div className="flex items-stretch justify-between gap-2 px-3 py-2"
           style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.75), transparent)' }}>

        {/* Left — Brand + Zone indicator */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <div className="text-[9px] font-mono uppercase tracking-widest text-amber-500">CH1400 • EHS Sim</div>
              {activeZone ? (
                <div className="text-[11px] font-bold text-slate-100">
                  {zones[activeZone]?.icon} {zones[activeZone]?.name}
                </div>
              ) : (
                <div className="text-[11px] text-slate-400">Plant Floor — Move to a sector</div>
              )}
            </div>
          </div>
        </div>

        {/* Right — Score + Safety meter + controls */}
        <div className="flex items-center gap-2">
          {/* Safety index */}
          <div className="bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5">
            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Safety Index</div>
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3" style={{ color: safetyColor }} />
              <span className="font-mono font-bold text-xs" style={{ color: safetyColor }}>
                {safety}%
              </span>
              <div className="w-14 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500"
                     style={{ width: `${Math.max(5, safety)}%`, background: safetyColor }} />
              </div>
            </div>
          </div>

          {/* Score */}
          <div className="bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5">
            <div className="text-[9px] font-mono text-slate-400 uppercase">Score</div>
            <div className="font-mono font-bold text-xs text-amber-300">{score} XP</div>
          </div>

          {/* Badges count */}
          <div className="bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 pointer-events-auto">
            <div className="text-[9px] font-mono text-slate-400 uppercase">Badges</div>
            <div className="font-mono font-bold text-xs text-purple-400">
              {user?.badges?.length ?? 0} / 6
            </div>
          </div>

          {/* Sound toggle */}
          <button
            onClick={onToggleMute}
            className="bg-slate-900/80 border border-slate-700 rounded-lg p-2 pointer-events-auto text-slate-400 hover:text-slate-100 transition"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Mini-map toggle */}
          <button
            onClick={onToggleMap}
            className="bg-slate-900/80 border border-slate-700 rounded-lg p-2 pointer-events-auto text-slate-400 hover:text-amber-400 transition"
            title="Toggle Mini Map (M)"
          >
            <Map className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controls hint bar at the very bottom right */}
      <div className="absolute bottom-2 right-3 text-[9px] font-mono text-slate-600 text-right pointer-events-none">
        WASD / ↑↓←→ Move &nbsp;|&nbsp; E Interact &nbsp;|&nbsp; M Map
      </div>
    </div>
  );
}
