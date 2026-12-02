/**
 * TILE RENDERER — Draws the tile map onto a canvas.
 * Uses solid colours + shapes to simulate industrial tile art.
 */
import { TILE_SIZE, MAP_COLS, MAP_ROWS, ZONES, getTile } from './mapData.js';

// Colour palette
const COLOURS = {
  wall:        '#1a1f2e',
  wallEdge:    '#0d1117',
  floor1:      '#2d3748',
  floor2:      '#1e2535',
  floorGrating:'#232b3a',
  pipeH:       '#475569',
  pipeV:       '#475569',
  pipeShine:   '#64748b',
  panel:       '#1d4ed8',
  panelLit:    '#3b82f6',
  panelScreen: '#0f172a',
  warnStripe:  '#f59e0b',
  warnDark:    '#1e293b',
  safeSign:    '#10b981',
  doorway:     '#334155',
  obstacle:    '#374151',
  obstacleTop: '#4b5563',
};

/** Pre-draw each zone's coloured backdrop directly onto the canvas before tiles */
export function drawZoneBackdrops(ctx) {
  Object.values(ZONES).forEach(zone => {
    const px = zone.tileX * TILE_SIZE;
    const py = zone.tileY * TILE_SIZE;
    const pw = zone.width * TILE_SIZE;
    const ph = zone.height * TILE_SIZE;

    // Zone background
    ctx.fillStyle = zone.color + '11';
    ctx.fillRect(px, py, pw, ph);

    // Zone border
    ctx.strokeStyle = zone.color + '55';
    ctx.lineWidth = 2;
    ctx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);

    // Zone label (top-left corner)
    ctx.fillStyle = zone.color + 'cc';
    ctx.fillRect(px, py, pw, 20);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${zone.icon} ${zone.name.toUpperCase()}`, px + 6, py + 14);
  });
}

/** Draw equipment decorations (tanks, stacks, machines) based on zone */
function drawEquipment(ctx, zone, tick) {
  ctx.save();
  const px = zone.tileX * TILE_SIZE;
  const py = zone.tileY * TILE_SIZE;

  if (zone.id === 'ETP') {
    // Water tanks
    [[11,11],[16,11]].forEach(([tx, ty], i) => {
      const x = tx * TILE_SIZE, y = ty * TILE_SIZE;
      ctx.fillStyle = '#1e3a5f';
      ctx.fillRect(x, y, 3*TILE_SIZE, 3*TILE_SIZE);
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(x+4, y+4, 3*TILE_SIZE-8, 3*TILE_SIZE-8);
      // Animated water ripple
      const ripple = Math.sin(tick * 0.05 + i * Math.PI) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(14,165,233,${0.3 + ripple * 0.2})`;
      ctx.fillRect(x+4, y+4, 3*TILE_SIZE-8, 3*TILE_SIZE-8);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x+2, y+2, 3*TILE_SIZE-4, 3*TILE_SIZE-4);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`TANK ${i+1}`, x + 1.5*TILE_SIZE, y + 1.5*TILE_SIZE + 4);
    });
  }

  if (zone.id === 'AIR') {
    // Boiler stacks with smoke
    [[35,7],[40,7],[46,7]].forEach(([tx, ty], i) => {
      const x = tx * TILE_SIZE, y = ty * TILE_SIZE;
      // Stack body
      ctx.fillStyle = '#374151';
      ctx.fillRect(x, y, 4*TILE_SIZE, 7*TILE_SIZE);
      ctx.fillStyle = '#4b5563';
      ctx.fillRect(x+2, y+2, 4*TILE_SIZE-4, 2);
      // Stack top cap
      ctx.fillStyle = '#6b7280';
      ctx.fillRect(x-2, y, 4*TILE_SIZE+4, 6);
      // Smoke animation
      const phase = (tick * 0.03 + i * 1.2) % (Math.PI * 2);
      for (let s = 0; s < 3; s++) {
        const sy = y - (s * 14) - (phase * 6 % 14);
        const alpha = Math.max(0, 0.4 - s * 0.12);
        const size = 10 + s * 5;
        ctx.beginPath();
        ctx.arc(x + 2*TILE_SIZE, sy, size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(156,163,175,${alpha})`;
        ctx.fill();
      }
      ctx.fillStyle = '#d1d5db';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('STACK', x + 2*TILE_SIZE, y + 4*TILE_SIZE);
    });
  }

  if (zone.id === 'NOISE') {
    // Compressors with vibration indicator
    [[58,10],[64,10],[70,10]].forEach(([tx, ty], i) => {
      const x = tx * TILE_SIZE, y = ty * TILE_SIZE;
      const vib = Math.sin(tick * 0.4 + i) * 1.5;
      ctx.fillStyle = '#374151';
      ctx.fillRect(x + vib, y, 4*TILE_SIZE, 4*TILE_SIZE);
      ctx.fillStyle = '#1e40af';
      ctx.fillRect(x+4+vib, y+4, 4*TILE_SIZE-8, 4*TILE_SIZE-8);
      ctx.fillStyle = '#93c5fd';
      ctx.font = '8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`CMPR-${i+1}`, x + 2*TILE_SIZE + vib, y + 2*TILE_SIZE + 4);
    });
  }

  if (zone.id === 'INCIDENT') {
    // Heavy machinery
    [[12,36],[19,36]].forEach(([tx, ty], i) => {
      const x = tx * TILE_SIZE, y = ty * TILE_SIZE;
      const spin = tick * 0.05 * (i ? -1 : 1);
      ctx.fillStyle = '#374151';
      ctx.fillRect(x, y, (i ? 4 : 5)*TILE_SIZE, 5*TILE_SIZE);
      // Spinning gear
      ctx.save();
      ctx.translate(x + (i ? 2 : 2.5)*TILE_SIZE, y + 2.5*TILE_SIZE);
      ctx.rotate(spin);
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI*2);
      ctx.stroke();
      for (let t = 0; t < 8; t++) {
        const a = (t / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*15, Math.sin(a)*15);
        ctx.lineTo(Math.cos(a)*26, Math.sin(a)*26);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = i ? '#7f1d1d' : '#1e3a8a';
      ctx.font = '7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(i ? 'CONVEYOR' : 'GRINDER', x + (i?2:2.5)*TILE_SIZE, y + 5*TILE_SIZE - 4);
    });
  }

  if (zone.id === 'REACTOR') {
    // Main reactor vessel
    const rx = 39 * TILE_SIZE, ry = 33 * TILE_SIZE;
    // Vessel body
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(rx, ry, 5*TILE_SIZE, 5*TILE_SIZE);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.strokeRect(rx+2, ry+2, 5*TILE_SIZE-4, 5*TILE_SIZE-4);
    // Animated temperature gauge
    const temp = 0.5 + Math.sin(tick * 0.02) * 0.3;
    ctx.fillStyle = `hsl(${120 - temp * 120}, 80%, 50%)`;
    ctx.fillRect(rx + 4, ry + 4, (5*TILE_SIZE-8) * temp, 8);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('REACTOR R-201', rx + 2.5*TILE_SIZE, ry + 3*TILE_SIZE);
    ctx.fillStyle = `rgba(251,191,36,${0.1 + temp*0.2})`;
    ctx.fillRect(rx, ry, 5*TILE_SIZE, 5*TILE_SIZE);

    // Condenser & HEX
    [[35,36],[45,36]].forEach(([tx, ty], i) => {
      const x = tx * TILE_SIZE, y = ty * TILE_SIZE;
      ctx.fillStyle = '#374151';
      ctx.fillRect(x, y, 3*TILE_SIZE, 3*TILE_SIZE);
      ctx.fillStyle = '#0369a1';
      ctx.font = '7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(i ? 'HEX-01' : 'COND', x + 1.5*TILE_SIZE, y + 1.5*TILE_SIZE + 3);
    });
  }

  if (zone.id === 'LAB') {
    // Lab benches
    [[58,34],[66,34],[58,40],[66,40]].forEach(([tx, ty]) => {
      const x = tx * TILE_SIZE, y = ty * TILE_SIZE;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x, y, 5*TILE_SIZE, 4*TILE_SIZE);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1;
      ctx.strokeRect(x+1, y+1, 5*TILE_SIZE-2, 4*TILE_SIZE-2);
      // Sample dots (test equipment)
      for (let d = 0; d < 3; d++) {
        ctx.beginPath();
        ctx.arc(x + (d+1)*TILE_SIZE, y + 2*TILE_SIZE, 5, 0, Math.PI*2);
        ctx.fillStyle = ['#0ea5e9','#f59e0b','#10b981'][d];
        ctx.fill();
      }
    });
  }

  ctx.restore();
}

/** Draw a single tile */
function drawTile(ctx, tileId, px, py, tick) {
  switch (tileId) {
    case 0: // Wall
      ctx.fillStyle = COLOURS.wall;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = COLOURS.wallEdge;
      ctx.fillRect(px, py, TILE_SIZE, 2);
      ctx.fillRect(px, py, 2, TILE_SIZE);
      break;

    case 1: // Concrete floor
      ctx.fillStyle = COLOURS.floor1;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 0.5;
      ctx.strokeRect(px + 0.5, py + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
      break;

    case 2: // Metal grating floor
      ctx.fillStyle = COLOURS.floorGrating;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = '#2d3a4a';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < TILE_SIZE; i += 8) {
        ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i, py + TILE_SIZE); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px, py + i); ctx.lineTo(px + TILE_SIZE, py + i); ctx.stroke();
      }
      break;

    case 3: // Pipe horizontal
      ctx.fillStyle = COLOURS.floor1;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = COLOURS.pipeH;
      ctx.fillRect(px, py + 10, TILE_SIZE, 12);
      ctx.fillStyle = COLOURS.pipeShine;
      ctx.fillRect(px, py + 11, TILE_SIZE, 3);
      break;

    case 4: // Pipe vertical
      ctx.fillStyle = COLOURS.floor1;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = COLOURS.pipeV;
      ctx.fillRect(px + 10, py, 12, TILE_SIZE);
      ctx.fillStyle = COLOURS.pipeShine;
      ctx.fillRect(px + 11, py, 3, TILE_SIZE);
      break;

    case 6: // Control panel
      ctx.fillStyle = COLOURS.floor1;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = COLOURS.panel;
      ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 10);
      // Blinking indicator LEDs
      const ledOn = Math.floor(tick / 20) % 2 === 0;
      [[6,6,'#10b981'],[14,6,'#f59e0b'],[22,6, ledOn ? '#ef4444' : '#7f1d1d']].forEach(([lx,ly,c]) => {
        ctx.beginPath();
        ctx.arc(px + lx, py + ly, 3, 0, Math.PI*2);
        ctx.fillStyle = c;
        ctx.fill();
      });
      ctx.fillStyle = COLOURS.panelScreen;
      ctx.fillRect(px + 4, py + 12, TILE_SIZE - 8, 10);
      ctx.fillStyle = '#22d3ee';
      ctx.font = '5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CTRL', px + TILE_SIZE/2, py + 20);
      break;

    case 8: // Warning stripe floor
      ctx.fillStyle = COLOURS.warnDark;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      for (let i = -TILE_SIZE; i < TILE_SIZE * 2; i += 8) {
        ctx.fillStyle = COLOURS.warnStripe;
        ctx.beginPath();
        ctx.moveTo(px + i, py);
        ctx.lineTo(px + i + 6, py);
        ctx.lineTo(px + i + 6 - TILE_SIZE, py + TILE_SIZE);
        ctx.lineTo(px + i - TILE_SIZE, py + TILE_SIZE);
        ctx.closePath();
        ctx.fill();
      }
      break;

    case 9: // Safety sign (on wall)
      ctx.fillStyle = COLOURS.wall;
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = COLOURS.safeSign;
      ctx.fillRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚠', px + TILE_SIZE/2, py + TILE_SIZE/2 + 4);
      break;

    default:
      break;
  }
}

/**
 * Main map renderer.
 * Draws only tiles visible in the current viewport to maintain performance.
 */
export function renderMap(ctx, map, camX, camY, canvasW, canvasH, tick) {
  const startCol = Math.max(0, Math.floor(camX / TILE_SIZE) - 1);
  const endCol   = Math.min(MAP_COLS - 1, Math.ceil((camX + canvasW) / TILE_SIZE) + 1);
  const startRow = Math.max(0, Math.floor(camY / TILE_SIZE) - 1);
  const endRow   = Math.min(MAP_ROWS - 1, Math.ceil((camY + canvasH) / TILE_SIZE) + 1);

  for (let row = startRow; row <= endRow; row++) {
    for (let col = startCol; col <= endCol; col++) {
      const px = col * TILE_SIZE - camX;
      const py = row * TILE_SIZE - camY;
      const tileId = map[row * MAP_COLS + col];
      drawTile(ctx, tileId, px, py, tick);
    }
  }

  // Draw equipment decorations on top
  Object.values(ZONES).forEach(zone => {
    // Check if zone is visible
    const zoneScreenX = zone.tileX * TILE_SIZE - camX;
    const zoneScreenY = zone.tileY * TILE_SIZE - camY;
    if (zoneScreenX < canvasW && zoneScreenX + zone.width*TILE_SIZE > 0 &&
        zoneScreenY < canvasH && zoneScreenY + zone.height*TILE_SIZE > 0) {
      drawEquipment(ctx, zone, tick);
    }
  });
}

/** Draw zone overlays (borders, labels) */
export function renderZoneOverlays(ctx, zones, camX, camY, completedZones, activeZone, tick) {
  Object.values(zones).forEach(zone => {
    const px = zone.tileX * TILE_SIZE - camX;
    const py = zone.tileY * TILE_SIZE - camY;
    const pw = zone.width * TILE_SIZE;
    const ph = zone.height * TILE_SIZE;
    const isCompleted = completedZones.includes(zone.id);
    const isActive = activeZone === zone.id;

    // Zone tinted background
    const alpha = isActive ? 0.15 : 0.06;
    ctx.fillStyle = zone.color + Math.round(alpha * 255).toString(16).padStart(2,'0');
    ctx.fillRect(px, py, pw, ph);

    // Zone border
    ctx.strokeStyle = isActive
      ? zone.color
      : isCompleted
        ? '#10b981'
        : zone.color + '66';
    ctx.lineWidth = isActive ? 2.5 : 1.5;
    if (isActive) {
      const pulse = Math.sin(tick * 0.08) * 0.4 + 0.6;
      ctx.strokeStyle = zone.color;
      ctx.globalAlpha = pulse;
    }
    ctx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);
    ctx.globalAlpha = 1;

    // Top label bar
    const labelH = 22;
    ctx.fillStyle = (isCompleted ? '#065f46' : zone.color + 'cc');
    ctx.fillRect(px, py, pw, labelH);

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${zone.icon} ${zone.name}`, px + 6, py + labelH - 6);

    if (isCompleted) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#6ee7b7';
      ctx.fillText('✔ CLEARED', px + pw - 6, py + labelH - 6);
    }

    // Entry arrow indicator
    const eax = zone.entryTile.x * TILE_SIZE - camX + TILE_SIZE/2;
    const eay = zone.entryTile.y * TILE_SIZE - camY;
    ctx.fillStyle = zone.color;
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    const bounce = Math.sin(tick * 0.1) * 4;
    ctx.fillText('▲', eax, eay - 4 + bounce);
  });
}

/** Draw all interactive plant equipment on the map with beacons */
export function renderPlantObjects(ctx, objects, camX, camY, currentTargetId, completedObjectIds = [], tick = 0) {
  if (!objects) return;

  Object.values(objects).forEach(obj => {
    const worldX = obj.tileX * TILE_SIZE + TILE_SIZE / 2;
    const worldY = obj.tileY * TILE_SIZE + TILE_SIZE / 2;
    const sx = worldX - camX;
    const sy = worldY - camY;

    // Viewport cull
    if (sx < -60 || sx > ctx.canvas.width + 60 || sy < -60 || sy > ctx.canvas.height + 60) return;

    const isTarget = obj.id === currentTargetId;
    const isCompleted = completedObjectIds.includes(obj.id);

    ctx.save();

    // If active target, draw animated pulsing beacon ring
    if (isTarget) {
      const pulseRadius = 24 + Math.sin(tick * 0.12) * 5;
      const alpha = 0.4 + Math.sin(tick * 0.12) * 0.3;
      ctx.beginPath();
      ctx.arc(sx, sy, pulseRadius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 158, 11, ${alpha * 0.25})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(245, 158, 11, ${alpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pulsing downward arrow above object
      const bounce = Math.sin(tick * 0.12) * 5;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(sx, sy - 26 + bounce);
      ctx.lineTo(sx - 6, sy - 36 + bounce);
      ctx.lineTo(sx + 6, sy - 36 + bounce);
      ctx.closePath();
      ctx.fill();

      // Floating text
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde68a';
      ctx.fillText('[E] TARGET OBJECT', sx, sy - 40 + bounce);
    }

    // Equipment base pedestal
    ctx.fillStyle = isCompleted ? '#064e3b' : isTarget ? '#78350f' : '#1e293b';
    ctx.strokeStyle = isCompleted ? '#10b981' : isTarget ? '#f59e0b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(sx - 16, sy - 16, 32, 32, 6);
    ctx.fill();
    ctx.stroke();

    // Equipment icon emoji
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(obj.icon, sx, sy);

    // Completed mark
    if (isCompleted) {
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('✓', sx + 10, sy - 10);
    }

    // Machine title label underneath
    ctx.fillStyle = isTarget ? '#fde68a' : '#94a3b8';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(obj.label, sx, sy + 18);

    ctx.restore();
  });
}
