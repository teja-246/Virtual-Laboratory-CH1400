/**
 * ZONE DETECTOR — Determines which zone the player is in,
 * whether the player is near an NPC, and handles zone transitions.
 */
import { TILE_SIZE, ZONES } from './mapData.js';

const NPC_INTERACT_DIST = 60; // pixels

/**
 * Get the zone the player is currently standing inside.
 */
export function getPlayerZone(playerX, playerY) {
  const ptx = playerX / TILE_SIZE;
  const pty = playerY / TILE_SIZE;

  for (const zone of Object.values(ZONES)) {
    if (ptx >= zone.tileX && ptx <= zone.tileX + zone.width &&
        pty >= zone.tileY && pty <= zone.tileY + zone.height) {
      return zone.id;
    }
  }
  return null;
}

/**
 * Returns the zone id of the nearest NPC the player can interact with,
 * or null if none within range.
 */
export function getNearbyNPC(playerX, playerY) {
  for (const zone of Object.values(ZONES)) {
    const npcX = zone.npcTile.x * TILE_SIZE + TILE_SIZE / 2;
    const npcY = zone.npcTile.y * TILE_SIZE + TILE_SIZE / 2;
    const dist = Math.hypot(playerX - npcX, playerY - npcY);
    if (dist < NPC_INTERACT_DIST) {
      return zone.id;
    }
  }
  return null;
}

/**
 * Is the player near the NPC of a specific zone?
 */
export function isNearNPC(playerX, playerY, zoneId) {
  const zone = ZONES[zoneId];
  if (!zone) return false;
  const npcX = zone.npcTile.x * TILE_SIZE + TILE_SIZE / 2;
  const npcY = zone.npcTile.y * TILE_SIZE + TILE_SIZE / 2;
  return Math.hypot(playerX - npcX, playerY - npcY) < NPC_INTERACT_DIST;
}
