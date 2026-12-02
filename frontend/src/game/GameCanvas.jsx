import React, { useRef, useEffect, useState, useCallback } from 'react';
import { buildTileMap, TILE_SIZE, ZONES, PLAYER_START } from '../engine/mapData.js';
import { renderMap, renderZoneOverlays, renderPlantObjects } from '../engine/renderer.js';
import { createPlayer, updatePlayer, drawPlayer, drawNPC } from '../engine/player.js';
import { createCamera, updateCamera } from '../engine/camera.js';
import { getPlayerZone, getNearbyNPC } from '../engine/zoneDetector.js';
import { getNearbyObject } from './plantObjects.js';
import { sound } from '../audio/soundEffects.js';

const ZONE_ARRAY = Object.values(ZONES);

export default function GameCanvas({
  user,
  completedZones,
  plantObjects,
  currentTargetId,
  completedObjectIds = [],
  onEnterZoneNPC,          // (zoneId) → show SOP / talk
  onInteractObject,        // (object) → execute on-site action
  onPlayerZoneChange,      // (zoneId | null)
  onPlayerMove,            // ({ x, y })
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    map: buildTileMap(),
    player: createPlayer(PLAYER_START.x, PLAYER_START.y),
    camera: null,
    keys: {},
    tick: 0,
    activeZone: null,
    nearbyNPC: null,
    nearbyObject: null,
    animId: null,
  });

  // Track key state
  useEffect(() => {
    const st = stateRef.current;
    const onDown = e => {
      st.keys[e.code] = true;

      // Handle interaction with equipment or NPC
      if ((e.code === 'KeyE' || e.code === 'Space') && !e.repeat) {
        if (st.nearbyObject) {
          onInteractObject(st.nearbyObject);
        } else if (st.nearbyNPC) {
          onEnterZoneNPC(st.nearbyNPC);
        }
      }

      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
    };
    const onUp = e => { st.keys[e.code] = false; };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [onEnterZoneNPC, onInteractObject]);

  // Expose a way for the mobile DPad to inject keys
  const handleVirtualKey = useCallback((code, pressed) => {
    stateRef.current.keys[code] = pressed;
    if (code === 'KeyE' && pressed) {
      if (stateRef.current.nearbyObject) {
        onInteractObject(stateRef.current.nearbyObject);
      } else if (stateRef.current.nearbyNPC) {
        onEnterZoneNPC(stateRef.current.nearbyNPC);
      }
    }
  }, [onEnterZoneNPC, onInteractObject]);

  // Store virtual key handler on window so parent can reach it
  useEffect(() => {
    window.__gameVirtualKey = handleVirtualKey;
    return () => { window.__gameVirtualKey = null; };
  }, [handleVirtualKey]);

  // Main game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const st = stateRef.current;

    // Init camera now that canvas dimensions are known
    st.camera = createCamera(canvas.width, canvas.height);

    let lastTime = 0;
    const loop = (timestamp) => {
      const dt = Math.min((timestamp - lastTime) / 16.67, 3);
      lastTime = timestamp;
      st.tick++;

      // Update player physics
      st.player = updatePlayer(st.player, st.keys, st.map, dt);

      // Report player position for HUD compass
      if (st.tick % 4 === 0 && onPlayerMove) {
        onPlayerMove({ x: st.player.x, y: st.player.y });
      }

      // Update camera smooth follow
      st.camera = updateCamera(st.camera, st.player.x, st.player.y);
      st.camera.canvasW = canvas.width;
      st.camera.canvasH = canvas.height;

      // Zone detection
      const zone = getPlayerZone(st.player.x, st.player.y);
      if (zone !== st.activeZone) {
        st.activeZone = zone;
        onPlayerZoneChange(zone);
      }

      // Proximity to equipment
      const nearObjResult = getNearbyObject(st.player.x, st.player.y, 48);
      st.nearbyObject = nearObjResult ? nearObjResult.obj : null;

      // Proximity to NPC
      const nearby = getNearbyNPC(st.player.x, st.player.y);
      if (nearby !== st.nearbyNPC) {
        st.nearbyNPC = nearby;
        if (nearby) sound.playClick();
      }

      // ── RENDER ────────────────────────────────────────────────────────────
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background
      ctx.fillStyle = '#0d1117';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cam = st.camera;

      // 1. Tile Map
      renderMap(ctx, st.map, cam.x, cam.y, canvas.width, canvas.height, st.tick);

      // 2. Zone Overlays
      renderZoneOverlays(ctx, ZONES, cam.x, cam.y, completedZones, st.activeZone, st.tick);

      // 3. Interactive Plant Objects
      renderPlantObjects(ctx, plantObjects, cam.x, cam.y, currentTargetId, completedObjectIds, st.tick);

      // 4. Safety Officer NPCs
      ZONE_ARRAY.forEach(z => {
        const npcWorldX = z.npcTile.x * TILE_SIZE + TILE_SIZE / 2;
        const npcWorldY = z.npcTile.y * TILE_SIZE + TILE_SIZE / 2;
        const sx = npcWorldX - cam.x;
        const sy = npcWorldY - cam.y;
        if (sx > -60 && sx < canvas.width + 60 && sy > -60 && sy < canvas.height + 60) {
          const isCompleted = completedZones.includes(z.id);
          drawNPC(ctx, { x: npcWorldX, y: npcWorldY }, cam.x, cam.y, st.tick);
          if (isCompleted) {
            ctx.fillStyle = '#10b981';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('✔', sx, sy - 38);
          }
        }
      });

      // 5. Player Character
      drawPlayer(ctx, st.player, cam.x, cam.y);

      // 6. Proximity Interaction Prompts above Player
      if (st.nearbyObject) {
        const px = st.player.x - cam.x;
        const py = st.player.y - cam.y - 44;
        const bounce = Math.sin(st.tick * 0.12) * 4;

        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(px - 75, py - 12 + bounce, 150, 22, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`[E] ${st.nearbyObject.label}`, px, py + 2 + bounce);
      } else if (st.nearbyNPC) {
        const px = st.player.x - cam.x;
        const py = st.player.y - cam.y - 42;
        const bounce = Math.sin(st.tick * 0.1) * 4;
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('[E] Talk to Safety Officer', px, py + bounce);
      }

      st.animId = requestAnimationFrame(loop);
    };

    st.animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(st.animId);
  }, [completedZones, plantObjects, currentTargetId, completedObjectIds, onPlayerZoneChange, onPlayerMove]);

  // Responsive canvas resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
      if (stateRef.current.camera) {
        stateRef.current.camera.canvasW = canvas.width;
        stateRef.current.camera.canvasH = canvas.height;
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block"
      style={{ cursor: 'default', touchAction: 'none' }}
    />
  );
}
