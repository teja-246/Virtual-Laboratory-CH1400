/**
 * CAMERA — Smooth follow camera centred on the player.
 */
import { TILE_SIZE, MAP_COLS, MAP_ROWS } from './mapData.js';

export function createCamera(canvasW, canvasH) {
  return { x: 0, y: 0, canvasW, canvasH };
}

/**
 * Returns updated camera that smoothly follows target position.
 */
export function updateCamera(camera, targetX, targetY) {
  const { canvasW, canvasH } = camera;
  const targetCamX = targetX - canvasW / 2;
  const targetCamY = targetY - canvasH / 2;

  // Clamp to world bounds
  const maxX = MAP_COLS * TILE_SIZE - canvasW;
  const maxY = MAP_ROWS * TILE_SIZE - canvasH;
  const clampedX = Math.max(0, Math.min(maxX, targetCamX));
  const clampedY = Math.max(0, Math.min(maxY, targetCamY));

  // Lerp for smooth follow
  const lerpFactor = 0.12;
  const newX = camera.x + (clampedX - camera.x) * lerpFactor;
  const newY = camera.y + (clampedY - camera.y) * lerpFactor;

  return { ...camera, x: newX, y: newY };
}
