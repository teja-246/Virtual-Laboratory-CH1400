import React from 'react';
import { ZONES, MAP_COLS, MAP_ROWS, TILE_SIZE } from '../engine/mapData.js';

/** Mini-map overlay showing zone positions, target objective, and player position */
export default function MiniMap({ playerX, playerY, targetObject, completedZones, activeZone, visible }) {
  if (!visible) return null;

  const SCALE = 3; // px per tile on mini-map
  const W = MAP_COLS * SCALE;
  const H = MAP_ROWS * SCALE;

  const playerMapX = (playerX / TILE_SIZE) * SCALE;
  const playerMapY = (playerY / TILE_SIZE) * SCALE;

  const targetMapX = targetObject ? targetObject.tileX * SCALE : null;
  const targetMapY = targetObject ? targetObject.tileY * SCALE : null;

  return (
    <div
      className="absolute bottom-10 right-3 rounded-xl overflow-hidden border border-slate-700 shadow-2xl fade-in"
      style={{ zIndex: 15, pointerEvents: 'none' }}
    >
      <div style={{ width: W, height: H, background: '#0d1117', position: 'relative' }}>
        {/* Zone rectangles */}
        {Object.values(ZONES).map(zone => {
          const isCompleted = completedZones.includes(zone.id);
          const isActive = activeZone === zone.id;
          return (
            <div
              key={zone.id}
              style={{
                position: 'absolute',
                left: zone.tileX * SCALE,
                top: zone.tileY * SCALE,
                width: zone.width * SCALE,
                height: zone.height * SCALE,
                background: isCompleted ? '#065f46' : (zone.color + '33'),
                border: `1px solid ${isActive ? zone.color : (isCompleted ? '#10b981' : zone.color + '55')}`,
                borderRadius: 2
              }}
            />
          );
        })}

        {/* Zone labels */}
        {Object.values(ZONES).map(zone => (
          <div
            key={zone.id + '-lbl'}
            style={{
              position: 'absolute',
              left: zone.tileX * SCALE + 2,
              top: zone.tileY * SCALE + 2,
              fontSize: 5,
              fontFamily: 'monospace',
              color: zone.color,
              lineHeight: 1.1,
              pointerEvents: 'none'
            }}
          >
            {zone.icon}
          </div>
        ))}

        {/* Corridors overlay */}
        <div style={{ position:'absolute', left:0, top:23*SCALE, width:W, height:7*SCALE, background:'rgba(45,55,72,0.4)' }} />
        <div style={{ position:'absolute', left:36*SCALE, top:0, width:8*SCALE, height:H, background:'rgba(45,55,72,0.4)' }} />
        <div style={{ position:'absolute', left:18*SCALE, top:0, width:6*SCALE, height:H, background:'rgba(45,55,72,0.3)' }} />
        <div style={{ position:'absolute', left:54*SCALE, top:0, width:6*SCALE, height:H, background:'rgba(45,55,72,0.3)' }} />

        {/* Objective Target Marker */}
        {targetMapX !== null && targetMapY !== null && (
          <div
            style={{
              position: 'absolute',
              left: targetMapX - 2,
              top: targetMapY - 2,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#f59e0b',
              border: '1.5px solid #fff',
              boxShadow: '0 0 6px #f59e0b',
              animation: 'pulse 1s infinite'
            }}
          />
        )}

        {/* Player dot */}
        <div
          style={{
            position: 'absolute',
            left: playerMapX - 3,
            top: playerMapY - 3,
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#38bdf8',
            border: '1px solid #fff',
            boxShadow: '0 0 4px #38bdf8'
          }}
        />

        {/* Legend */}
        <div style={{
          position:'absolute', bottom:2, left:2, fontSize:5, fontFamily:'monospace', color:'#94a3b8', lineHeight:1.3
        }}>
          ● YOU (BLUE) &nbsp; ● TARGET (AMBER)
        </div>
      </div>
      <div className="bg-slate-900 px-2 py-0.5 text-[9px] font-mono text-slate-500 text-center border-t border-slate-800">
        PLANT MAP • M to close
      </div>
    </div>
  );
}
