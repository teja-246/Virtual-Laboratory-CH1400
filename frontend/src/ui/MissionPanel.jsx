import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, ArrowRight, ArrowUp, ArrowDown } from 'lucide-react';

/** Mission overlay shown as a bottom panel during active missions */
export default function MissionPanel({ mission, zoneColor, onComplete, onFail }) {
  if (!mission) return null;

  switch (mission.type) {
    case 'scenario':
    case 'calculate':
    case 'hazop':
      return <ScenarioMission mission={mission} zoneColor={zoneColor} onComplete={onComplete} />;
    case 'sequencer':
      return <SequencerMission mission={mission} zoneColor={zoneColor} onComplete={onComplete} />;
    case 'calibration':
      return <CalibrationMission mission={mission} zoneColor={zoneColor} onComplete={onComplete} />;
    case 'match':
      return <MatchMission mission={mission} zoneColor={zoneColor} onComplete={onComplete} />;
    default:
      return null;
  }
}

/* ─── Scenario / Choose Action ──────────────────────────────────────────── */
function ScenarioMission({ mission, zoneColor, onComplete }) {
  const [chosen, setChosen] = useState(null);
  const [result, setResult] = useState(null);

  const handleChoose = (opt) => {
    if (result) return;
    setChosen(opt);
    setResult(opt.correct ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    onComplete(result === 'correct');
  };

  return (
    <div className="mission-popup slide-up" style={{ '--zone-color': zoneColor }}>
      <div className="bg-slate-900/97 border-t-2 backdrop-blur-md"
           style={{ borderColor: zoneColor }}>
        {/* Header */}
        <div className="px-4 pt-3 pb-2 flex items-center justify-between"
             style={{ background: zoneColor + '22' }}>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest"
                 style={{ color: zoneColor }}>
              Active Mission
            </div>
            <h3 className="font-bold text-slate-100 text-sm">{mission.title}</h3>
          </div>
          {result && (
            <div className={`flex items-center gap-1.5 text-xs font-bold ${result === 'correct' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {result === 'correct' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {result === 'correct' ? '+25 XP' : '-10 XP'}
            </div>
          )}
        </div>

        <div className="p-4 max-h-[55vh] overflow-y-auto space-y-3">
          {/* Story context */}
          <p className="text-xs text-slate-400 italic border-l-2 border-slate-700 pl-3">
            {mission.storyText}
          </p>

          {/* Alarm / incident description */}
          <div className="p-3 rounded-xl text-sm font-medium text-slate-100 leading-relaxed"
               style={{ background: zoneColor + '15', border: `1px solid ${zoneColor}44` }}>
            {mission.alarmText}
          </div>

          {/* Options */}
          {!result ? (
            <div className="grid gap-2">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                What do you do?
              </div>
              {mission.options.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleChoose(opt)}
                  className="w-full text-left px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-500 text-xs sm:text-sm text-slate-200 transition active:scale-[0.98]"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <div>
              {/* Show all options with coloured result */}
              <div className="grid gap-2 mb-3">
                {mission.options.map(opt => {
                  let cls = 'opacity-40 bg-slate-900 border-slate-800';
                  if (opt.correct) cls = 'bg-emerald-950/50 border-emerald-500 text-emerald-100';
                  else if (opt.id === chosen?.id) cls = 'bg-rose-950/50 border-rose-500 text-rose-100';
                  return (
                    <div key={opt.id}
                         className={`w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition ${cls}`}>
                      {opt.label}
                    </div>
                  );
                })}
              </div>

              {/* Didactic feedback */}
              <div className={`p-3 rounded-xl text-xs leading-relaxed mb-3 ${
                result === 'correct'
                  ? 'bg-emerald-950/40 border border-emerald-500/50 text-emerald-200'
                  : 'bg-rose-950/40 border border-rose-500/50 text-rose-200'
              }`}>
                {chosen?.feedback}
              </div>

              <button
                onClick={handleNext}
                className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950 flex items-center justify-center gap-2 transition active:scale-[0.98]"
                style={{ background: zoneColor }}
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Sequencer Mission ──────────────────────────────────────────────────── */
function SequencerMission({ mission, zoneColor, onComplete }) {
  const [items, setItems] = useState([...mission.shuffled]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const move = (idx, dir) => {
    const arr = [...items];
    const to = idx + dir;
    if (to < 0 || to >= arr.length) return;
    [arr[idx], arr[to]] = [arr[to], arr[idx]];
    setItems(arr);
    setChecked(false);
  };

  const check = () => {
    const ok = items.every((item, i) => item === mission.correctOrder[i]);
    setChecked(true);
    setCorrect(ok);
    if (ok) setTimeout(() => onComplete(true), 1200);
  };

  return (
    <div className="mission-popup slide-up">
      <div className="bg-slate-900/97 border-t-2 backdrop-blur-md" style={{ borderColor: zoneColor }}>
        <div className="px-4 pt-3 pb-2" style={{ background: zoneColor + '22' }}>
          <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: zoneColor }}>Active Mission</div>
          <h3 className="font-bold text-slate-100 text-sm">{mission.title}</h3>
        </div>
        <div className="p-4 max-h-[55vh] overflow-y-auto space-y-3">
          <p className="text-xs text-slate-400 italic border-l-2 border-slate-700 pl-3">{mission.storyText}</p>
          <div className="p-3 rounded-xl text-sm text-slate-100" style={{ background: zoneColor + '15', border: `1px solid ${zoneColor}44` }}>
            {mission.alarmText}
          </div>
          <div className="space-y-2">
            {items.map((item, idx) => (
              <div key={item}
                   className={`flex items-center gap-3 px-3 py-2 rounded-xl border text-xs text-slate-200 transition ${
                     checked && correct ? 'bg-emerald-950/40 border-emerald-500' : 'bg-slate-800 border-slate-700'
                   }`}>
                <span className="w-6 h-6 rounded-full border border-slate-600 flex items-center justify-center font-mono font-bold text-[11px]"
                      style={{ color: zoneColor }}>
                  {idx + 1}
                </span>
                <span className="flex-1">{item}</span>
                <div className="flex gap-1">
                  <button onClick={() => move(idx, -1)} disabled={idx === 0 || checked}
                          className="p-1 rounded bg-slate-700 hover:bg-slate-600 disabled:opacity-30 transition">
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button onClick={() => move(idx, 1)} disabled={idx === items.length-1 || checked}
                          className="p-1 rounded bg-slate-700 hover:bg-slate-600 disabled:opacity-30 transition">
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {checked && !correct && (
            <div className="p-2 rounded-lg bg-rose-950/40 border border-rose-500/50 text-rose-300 text-xs">
              Incorrect sequence — review unit operation flow kinetics and try again.
            </div>
          )}
          {!correct && (
            <button onClick={check}
                    className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950"
                    style={{ background: zoneColor }}>
              Verify Sequence
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Calibration / Slider Mission ──────────────────────────────────────── */
function CalibrationMission({ mission, zoneColor, onComplete }) {
  const initState = {};
  mission.controls.forEach(c => { initState[c.id] = c.initial; });
  const [values, setValues] = useState(initState);
  const [locked, setLocked] = useState(false);

  // Compute live metrics
  const pmBase = mission.targets?.pm !== undefined ? (() => {
    const espCtrl = mission.controls.find(c => c.effect === 'pm');
    const pulseCtrl = mission.controls.find(c => c.effect === 'pm_pulse');
    const pm = Math.max(10, Math.round(
      (espCtrl?.baseline ?? 180) - (values[espCtrl?.id] * (espCtrl?.coefficient ?? 2.8))
                                  - ((espCtrl?.max - values[pulseCtrl?.id]) * (pulseCtrl?.coefficient ?? 0.4))
    ));
    return pm;
  })() : null;

  const so2 = (() => {
    const ctrl = mission.controls.find(c => c.effect === 'so2');
    if (!ctrl) return null;
    return Math.max(15, Math.round(ctrl.baseline - values[ctrl.id] * ctrl.coefficient));
  })();

  const pmOk = pmBase === null || pmBase <= (mission.targets?.pm ?? 50);
  const so2Ok = so2 === null || so2 <= (mission.targets?.so2 ?? 100);
  const allOk = pmOk && so2Ok;

  const handleLock = () => {
    if (!allOk) return;
    setLocked(true);
    setTimeout(() => onComplete(true), 800);
  };

  return (
    <div className="mission-popup slide-up">
      <div className="bg-slate-900/97 border-t-2 backdrop-blur-md" style={{ borderColor: zoneColor }}>
        <div className="px-4 pt-3 pb-2" style={{ background: zoneColor + '22' }}>
          <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: zoneColor }}>Active Mission — Calibration</div>
          <h3 className="font-bold text-slate-100 text-sm">{mission.title}</h3>
        </div>
        <div className="p-4 max-h-[55vh] overflow-y-auto space-y-3">
          <p className="text-xs text-slate-400 italic border-l-2 border-slate-700 pl-3">{mission.storyText}</p>

          {/* Live gauges */}
          <div className="grid grid-cols-2 gap-3">
            {pmBase !== null && (
              <div className={`p-3 rounded-xl border text-center ${pmOk ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-rose-500/50 bg-rose-950/20'}`}>
                <div className="text-[10px] font-mono text-slate-400">Stack PM</div>
                <div className={`text-xl font-bold font-mono ${pmOk ? 'text-emerald-400' : 'text-rose-400'}`}>{pmBase}</div>
                <div className="text-[9px] text-slate-500">mg/Nm³ (limit: {mission.targets.pm})</div>
              </div>
            )}
            {so2 !== null && (
              <div className={`p-3 rounded-xl border text-center ${so2Ok ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-rose-500/50 bg-rose-950/20'}`}>
                <div className="text-[10px] font-mono text-slate-400">Stack SO₂</div>
                <div className={`text-xl font-bold font-mono ${so2Ok ? 'text-emerald-400' : 'text-rose-400'}`}>{so2}</div>
                <div className="text-[9px] text-slate-500">mg/Nm³ (limit: {mission.targets.so2})</div>
              </div>
            )}
          </div>

          {/* Sliders */}
          <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
            {mission.controls.map(ctrl => (
              <div key={ctrl.id}>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">{ctrl.label}:</span>
                  <span style={{ color: zoneColor }} className="font-bold">{values[ctrl.id]} {ctrl.unit}</span>
                </div>
                <input
                  type="range"
                  min={ctrl.min} max={ctrl.max}
                  value={values[ctrl.id]}
                  disabled={locked}
                  onChange={e => setValues(v => ({ ...v, [ctrl.id]: Number(e.target.value) }))}
                  className="w-full"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleLock}
            disabled={!allOk || locked}
            className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: allOk ? zoneColor : '#374151', color: allOk ? '#0f172a' : '#6b7280' }}
          >
            {locked ? '✔ Calibration Locked!' : allOk ? 'Lock In Calibration' : 'Parameters Non-Compliant'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Match / Pairs Mission ──────────────────────────────────────────────── */
function MatchMission({ mission, zoneColor, onComplete }) {
  const [selections, setSelections] = useState({});
  const [done, setDone] = useState(false);

  const allCodes = mission.pairs.map(p => p.code);

  const handleSelect = (domain, code) => {
    if (done) return;
    const next = { ...selections, [domain]: code };
    setSelections(next);
    if (Object.keys(next).length === mission.pairs.length) {
      const allCorrect = mission.pairs.every(p => next[p.domain] === p.code);
      setDone(true);
      setTimeout(() => onComplete(allCorrect), 1200);
    }
  };

  return (
    <div className="mission-popup slide-up">
      <div className="bg-slate-900/97 border-t-2 backdrop-blur-md" style={{ borderColor: zoneColor }}>
        <div className="px-4 pt-3 pb-2" style={{ background: zoneColor + '22' }}>
          <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: zoneColor }}>Active Mission — Standards Exam</div>
          <h3 className="font-bold text-slate-100 text-sm">{mission.title}</h3>
        </div>
        <div className="p-4 max-h-[55vh] overflow-y-auto space-y-3">
          <p className="text-xs text-slate-400 italic border-l-2 border-slate-700 pl-3">{mission.storyText}</p>
          <div className="text-sm text-slate-200 p-3 rounded-xl" style={{ background: zoneColor + '15', border: `1px solid ${zoneColor}44` }}>
            {mission.alarmText}
          </div>
          <div className="space-y-2.5">
            {mission.pairs.map(pair => {
              const sel = selections[pair.domain];
              const correct = sel === pair.code;
              return (
                <div key={pair.domain} className="flex items-center gap-3">
                  <div className="flex-1 text-xs text-slate-300 font-medium">{pair.domain}</div>
                  <select
                    value={sel || ''}
                    disabled={done}
                    onChange={e => handleSelect(pair.domain, e.target.value)}
                    className={`p-1.5 rounded-lg bg-slate-800 border text-xs font-mono focus:outline-none ${
                      !sel ? 'border-slate-700' : correct ? 'border-emerald-500 text-emerald-300' : 'border-rose-500 text-rose-300'
                    }`}
                  >
                    <option value="">Select IS code</option>
                    {allCodes.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
