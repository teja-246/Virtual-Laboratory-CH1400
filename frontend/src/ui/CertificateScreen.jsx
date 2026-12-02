import React, { useEffect } from 'react';
import { Award, CheckCheck, Printer, ArrowLeft, Shield, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CertificateScreen({ certificate, user, onBack }) {
  useEffect(() => {
    try {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } catch {}
  }, []);

  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950 flex flex-col items-center justify-start py-6 px-4">
      {/* Actions bar */}
      <div className="w-full max-w-3xl flex items-center justify-between mb-6 gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Plant
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider transition"
        >
          <Printer className="w-4 h-4" />
          Print / Save PDF
        </button>
      </div>

      {/* Certificate card */}
      <div className="w-full max-w-3xl rounded-3xl bg-slate-900 border-4 border-double border-amber-500/40 p-8 shadow-2xl relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute right-4 -bottom-8 opacity-[0.04] pointer-events-none">
          <Shield className="w-72 h-72 text-amber-500" />
        </div>

        <div className="border border-slate-700/60 p-6 rounded-2xl bg-slate-950/50 space-y-6">
          {/* Title section */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-widest">
              <Shield className="w-3.5 h-3.5" />
              National Industrial Safety Council — Academic Board
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-serif">
              CERTIFICATE OF PROFICIENCY
            </h1>
            <p className="text-xs text-slate-400 font-mono tracking-widest uppercase">
              In Industrial Safety, Environmental Engineering & Risk Management
            </p>
          </div>

          {/* Recipient */}
          <div className="text-center space-y-2">
            <p className="text-xs text-slate-400 uppercase tracking-wider">This certifies that</p>
            <h2 className="text-3xl font-bold text-amber-400 font-serif underline decoration-amber-500/30 underline-offset-8">
              {certificate.studentName}
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              has successfully completed all 6 operational sectors of the interactive plant simulation for
            </p>
            <div className="text-lg font-bold font-mono text-slate-100">
              CH1400: Environment and Safety Engineering
            </div>
            <div className="text-xs text-slate-400 font-mono">3-0-0 / 3 Credits (Theory)</div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {[
              { label: 'Grade', value: certificate.grade, color: '#10b981' },
              { label: 'Safety Index', value: certificate.safetyIndex + '%', color: '#f59e0b' },
              { label: 'Score', value: certificate.totalScore + ' XP', color: '#06b6d4' },
              { label: 'Status', value: 'VERIFIED', color: '#a855f7' },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <div className="text-[10px] font-mono text-slate-400 uppercase">{item.label}</div>
                <div className="text-base font-bold font-mono mt-0.5" style={{ color: item.color }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Badges */}
          {certificate.badgesEarned?.length > 0 && (
            <div className="text-center space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Competency Badges Earned</div>
              <div className="flex flex-wrap justify-center gap-2">
                {certificate.badgesEarned.map((b, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-amber-300 border border-amber-500/30 text-xs">
                    <Star className="w-3 h-3 text-amber-400" />
                    {b}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Modules covered */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <div className="font-mono font-bold text-slate-300 mb-2">Modules Completed:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-400">
              {certificate.syllabusCovered.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono text-slate-400">Certificate Code:</div>
              <div className="font-mono text-sm font-bold text-amber-400">{certificate.certificateCode}</div>
              <div className="text-[10px] text-slate-500">
                Issued: {new Date(certificate.issuedOn).toLocaleDateString()}
              </div>
            </div>
            <div className="text-right">
              <div className="font-serif italic text-lg text-slate-200 border-b border-slate-700 pb-1 px-4">
                Dr. R. K. Mukherjee, FNAE
              </div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">
                Chief Controller of Industrial Safety
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
