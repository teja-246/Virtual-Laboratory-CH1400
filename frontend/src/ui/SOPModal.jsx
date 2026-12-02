import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight, Shield, X } from 'lucide-react';

/** Pre-entry SOP / Safety briefing modal — appears before first entering a zone */
export default function SOPModal({ zone, sopData, onAccept, onDecline }) {
  const [acknowledged, setAcknowledged] = useState(false);

  if (!zone || !sopData) return null;

  return (
    <div className="sop-overlay fade-in">
      <div className="w-full max-w-lg flex flex-col rounded-2xl overflow-hidden shadow-2xl"
           style={{ border: `2px solid ${zone.color}66`, background: '#0f172a' }}>

        {/* Hazard stripe top */}
        <div className="hazard-bar" />

        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between"
             style={{ background: zone.color + '1a' }}>
          <div className="flex items-center gap-3">
            <div className="text-3xl">{zone.icon}</div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                {zone.name} — Mandatory Pre-Entry SOP
              </div>
              <h2 className="text-base font-extrabold text-slate-100">
                {sopData.title}
              </h2>
            </div>
          </div>
          <button onClick={onDecline} className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* SOP Precautions */}
        <div className="p-5 overflow-y-auto max-h-[50vh] space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-3"
               style={{ color: zone.color }}>
            <Shield className="w-4 h-4" />
            Safety Precautions & Key Thresholds
          </div>

          <div className="space-y-2.5">
            {sopData.lines.map((line, i) => (
              <div key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed p-2.5 rounded-lg bg-slate-800/40 border border-slate-800">
                <span className="text-slate-500 font-mono text-xs pt-0.5 shrink-0">{String(i+1).padStart(2,'0')}</span>
                <span>{line}</span>
              </div>
            ))}
          </div>

          {/* Acknowledge checkbox */}
          <div
            onClick={() => setAcknowledged(!acknowledged)}
            className={`mt-4 flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
              acknowledged ? 'bg-emerald-950/30 border-emerald-500/50' : 'bg-slate-800/40 border-slate-700 hover:border-slate-500'
            }`}
          >
            <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
              acknowledged ? 'border-emerald-500 bg-emerald-500 text-slate-950' : 'border-slate-600'
            }`}>
              {acknowledged && <CheckCircle2 className="w-4 h-4 stroke-[3]" />}
            </div>
            <span className="text-xs text-slate-300 select-none">
              I have read and understood all safety precautions, statutory thresholds, and PPE requirements for this operational sector.
            </span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onDecline}
            className="text-xs text-slate-500 hover:text-slate-300 transition"
          >
            ← Return to plant floor
          </button>
          <button
            onClick={onAccept}
            disabled={!acknowledged}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: acknowledged ? zone.color : '#374151',
              color: acknowledged ? '#0f172a' : '#6b7280'
            }}
          >
            Enter {zone.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
