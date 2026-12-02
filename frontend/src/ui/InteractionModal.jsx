import React, { useState } from 'react';
import { 
  X, CheckCircle, ArrowRight, Shield, AlertTriangle, 
  RotateCw, Lock, Sliders, Eye, Sparkles, CheckCheck, Flame
} from 'lucide-react';
import { sound } from '../audio/soundEffects.js';

export default function InteractionModal({ 
  targetObject, 
  mission, 
  onPerformAction, 
  onClose 
}) {
  const [completed, setCompleted] = useState(false);
  const [actionVal, setActionVal] = useState(50);
  const [lotoLocked, setLotoLocked] = useState(false);
  const [valveSpins, setValveSpins] = useState(0);

  if (!targetObject || !mission) return null;

  const handleComplete = () => {
    sound.playSuccess();
    setCompleted(true);
  };

  const handleFinishAndAdvance = () => {
    onPerformAction(mission);
  };

  return (
    <div className="dialog-overlay fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border-2 border-amber-500/60 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
              {targetObject.icon}
            </span>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                On-Site Equipment Intervention
              </div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                {targetObject.name}
              </h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body content */}
        <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          
          {/* Mission context */}
          <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 text-xs sm:text-sm text-slate-200 leading-relaxed">
            <strong className="text-amber-300 block mb-1">{mission.title}</strong>
            {mission.instruction}
          </div>

          {/* Interactive Mechanical Widget */}
          {!completed ? (
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              
              {/* Type: Valve Spinning */}
              {mission.actionType === 'valve' && (
                <div className="text-center space-y-3">
                  <div className="text-xs font-mono text-slate-400">
                    Click the handwheel 3 times to open neutralisation flow
                  </div>
                  <button
                    onClick={() => {
                      sound.playClick();
                      const next = valveSpins + 1;
                      setValveSpins(next);
                      if (next >= 3) handleComplete();
                    }}
                    className="w-24 h-24 rounded-full border-4 border-amber-500 bg-amber-500/10 hover:bg-amber-500/20 active:scale-95 transition mx-auto flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20 group"
                  >
                    <RotateCw className="w-10 h-10 transition duration-300 group-hover:rotate-90" />
                  </button>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-400 h-full transition-all duration-300"
                      style={{ width: `${(valveSpins / 3) * 100}%` }}
                    />
                  </div>
                  <div className="text-[11px] font-mono text-slate-300">
                    Turns: {valveSpins} / 3 Complete
                  </div>
                </div>
              )}

              {/* Type: Switch / Lever */}
              {['switch', 'lever'].includes(mission.actionType) && (
                <div className="text-center space-y-4">
                  <div className="text-xs font-mono text-slate-400">
                    Engage heavy duty industrial power breaker / rake
                  </div>
                  <button
                    onClick={handleComplete}
                    className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-extrabold text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>{mission.actionPrompt}</span>
                  </button>
                </div>
              )}

              {/* Type: Slider / Calibration (ESP, Alum, etc.) */}
              {mission.actionType === 'slider' && (
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-mono text-slate-300">
                    <span>Calibration Target Setting:</span>
                    <span className="text-amber-400 font-bold">{actionVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={actionVal}
                    onChange={(e) => {
                      sound.playClick();
                      setActionVal(Number(e.target.value));
                    }}
                    className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>10% (Low)</span>
                    <span className="text-emerald-400 font-semibold">Safe Optimal Range: 40% - 60%</span>
                    <span>100% (Overload)</span>
                  </div>
                  <button
                    onClick={handleComplete}
                    disabled={actionVal < 35 || actionVal > 65}
                    className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
                      actionVal >= 35 && actionVal <= 65
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 active:scale-95'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {actionVal >= 35 && actionVal <= 65 ? 'Lock In Calibration Target' : 'Adjust Slider Into Safe Range'}
                  </button>
                </div>
              )}

              {/* Type: LOTO Padlock */}
              {mission.actionType === 'loto' && (
                <div className="text-center space-y-3">
                  <div className="text-xs font-mono text-slate-400">
                    Apply safety padlock & danger isolation tag to MCC disconnect
                  </div>
                  <button
                    onClick={() => {
                      sound.playClick();
                      setLotoLocked(true);
                      setTimeout(handleComplete, 600);
                    }}
                    className={`w-28 h-28 rounded-2xl border-2 mx-auto flex flex-col items-center justify-center gap-1 transition ${
                      lotoLocked
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : 'bg-rose-500/10 border-rose-500 text-rose-400 hover:bg-rose-500/20 active:scale-95'
                    }`}
                  >
                    <Lock className="w-10 h-10" />
                    <span className="text-[10px] font-mono font-bold">
                      {lotoLocked ? 'LOCKED OUT' : 'CLICK TO LOCK'}
                    </span>
                  </button>
                  <p className="text-[11px] text-slate-400">
                    OSHA 1910.147 / Factories Act §22 Lockout Procedure
                  </p>
                </div>
              )}

              {/* Type: Scan / Inspection / Locker / Barrier / Sample / Sign */}
              {!['valve', 'switch', 'lever', 'slider', 'loto'].includes(mission.actionType) && (
                <div className="text-center space-y-4">
                  <div className="text-xs font-mono text-slate-400">
                    Perform physical verification and execute standard operating task
                  </div>
                  <button
                    onClick={handleComplete}
                    className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-extrabold text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <CheckCheck className="w-5 h-5" />
                    <span>{mission.actionPrompt}</span>
                  </button>
                </div>
              )}

            </div>
          ) : (
            /* Action Complete / Didactic Feedback View */
            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/60 space-y-3 text-emerald-200">
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-300">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span>Intervention Successful & Verified</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                {mission.completionText}
              </p>
              <div className="flex items-center gap-3 pt-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                  +{mission.scoreAward} XP
                </span>
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                  Safety Index +{mission.safetyIndexAward}%
                </span>
                {mission.badgeAward && (
                  <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                    🏅 {mission.badgeAward}
                  </span>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-slate-950 border-t border-slate-800 flex justify-end">
          {completed ? (
            <button
              onClick={handleFinishAndAdvance}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>{mission.isZoneFinal ? 'Sector Cleared! Next Mission' : 'Continue Plant Tour'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-slate-200 text-xs transition"
            >
              Cancel
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
