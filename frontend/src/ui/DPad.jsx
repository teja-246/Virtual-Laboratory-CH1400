import React from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

/** Mobile virtual D-pad controller */
export default function DPad({ onKeyChange }) {
  const press = (key) => () => onKeyChange(key, true);
  const release = (key) => () => onKeyChange(key, false);

  const btn = (dir, Icon, key) => (
    <button
      className="dpad-btn"
      onPointerDown={press(key)}
      onPointerUp={release(key)}
      onPointerLeave={release(key)}
      onPointerCancel={release(key)}
    >
      <Icon className="w-5 h-5" />
    </button>
  );

  return (
    <div
      className="absolute bottom-16 left-4 z-20 select-none"
      style={{ touchAction: 'none' }}
    >
      <div className="grid grid-cols-3 gap-1" style={{ width: 160 }}>
        <div />
        {btn('up', ChevronUp, 'ArrowUp')}
        <div />
        {btn('left', ChevronLeft, 'ArrowLeft')}
        <button
          className="dpad-btn bg-amber-500/20 border-amber-500"
          onPointerDown={press('KeyE')}
          onPointerUp={release('KeyE')}
          onPointerLeave={release('KeyE')}
        >
          E
        </button>
        {btn('right', ChevronRight, 'ArrowRight')}
        <div />
        {btn('down', ChevronDown, 'ArrowDown')}
        <div />
      </div>
      <div className="text-center text-[9px] font-mono text-slate-500 mt-1">Move / (E) Interact</div>
    </div>
  );
}
