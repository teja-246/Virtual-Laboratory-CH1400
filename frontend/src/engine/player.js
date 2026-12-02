/**
 * PLAYER — Handles movement, physics, animation, and collision detection.
 */
import { TILE_SIZE, MAP_COLS, MAP_ROWS, isSolid } from './mapData.js';

const PLAYER_SPEED = 2.5;        // px per frame
const PLAYER_SIZE = 20;          // collision box (square)
const SPRITE_SIZE = 24;          // visual size

/** Directions */
export const DIR = { DOWN: 0, LEFT: 1, RIGHT: 2, UP: 3 };

/**
 * Player state factory
 */
export function createPlayer(startTileX, startTileY) {
  return {
    x: startTileX * TILE_SIZE + TILE_SIZE / 2,
    y: startTileY * TILE_SIZE + TILE_SIZE / 2,
    vx: 0,
    vy: 0,
    facing: DIR.DOWN,
    animFrame: 0,
    animTick: 0,
    isMoving: false,
    helmet: true,
  };
}

/**
 * Update player position based on input keys.
 * Returns updated player state.
 */
export function updatePlayer(player, keys, map, dt) {
  let { x, y, animFrame, animTick } = player;
  let vx = 0, vy = 0;
  let facing = player.facing;
  let isMoving = false;

  if (keys.ArrowLeft  || keys.KeyA || keys.a) { vx -= PLAYER_SPEED; facing = DIR.LEFT;  isMoving = true; }
  if (keys.ArrowRight || keys.KeyD || keys.d) { vx += PLAYER_SPEED; facing = DIR.RIGHT; isMoving = true; }
  if (keys.ArrowUp    || keys.KeyW || keys.w) { vy -= PLAYER_SPEED; facing = DIR.UP;    isMoving = true; }
  if (keys.ArrowDown  || keys.KeyS || keys.s) { vy += PLAYER_SPEED; facing = DIR.DOWN;  isMoving = true; }

  // Normalize diagonal
  if (vx !== 0 && vy !== 0) {
    const len = Math.sqrt(vx*vx + vy*vy);
    vx = (vx / len) * PLAYER_SPEED;
    vy = (vy / len) * PLAYER_SPEED;
  }

  // Collision detection — resolve X and Y separately
  const half = PLAYER_SIZE / 2;

  // Try moving X
  const nx = x + vx;
  const leftTile   = Math.floor((nx - half) / TILE_SIZE);
  const rightTile  = Math.floor((nx + half - 1) / TILE_SIZE);
  const topTile    = Math.floor((y - half) / TILE_SIZE);
  const bottomTile = Math.floor((y + half - 1) / TILE_SIZE);

  if (!isSolid(map, leftTile, topTile) && !isSolid(map, leftTile, bottomTile) &&
      !isSolid(map, rightTile, topTile) && !isSolid(map, rightTile, bottomTile)) {
    x = nx;
  }

  // Try moving Y
  const ny = y + vy;
  const leftTileY  = Math.floor((x - half) / TILE_SIZE);
  const rightTileY = Math.floor((x + half - 1) / TILE_SIZE);
  const topTileY   = Math.floor((ny - half) / TILE_SIZE);
  const botTileY   = Math.floor((ny + half - 1) / TILE_SIZE);

  if (!isSolid(map, leftTileY, topTileY) && !isSolid(map, rightTileY, topTileY) &&
      !isSolid(map, leftTileY, botTileY) && !isSolid(map, rightTileY, botTileY)) {
    y = ny;
  }

  // Clamp to world bounds
  x = Math.max(half, Math.min(MAP_COLS * TILE_SIZE - half, x));
  y = Math.max(half, Math.min(MAP_ROWS * TILE_SIZE - half, y));

  // Animation
  if (isMoving) {
    animTick++;
    if (animTick >= 10) { animTick = 0; animFrame = (animFrame + 1) % 4; }
  } else {
    animFrame = 0;
    animTick = 0;
  }

  return { ...player, x, y, vx, vy, facing, animFrame, animTick, isMoving };
}

/**
 * Draw the player character (hard-coded sprite using canvas shapes).
 * Character looks like a worker wearing a yellow hard hat.
 */
export function drawPlayer(ctx, player, camX, camY) {
  const sx = player.x - camX;
  const sy = player.y - camY;
  const f = player.animFrame;
  const facing = player.facing;

  ctx.save();

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(sx, sy + 11, 10, 4, 0, 0, Math.PI*2);
  ctx.fill();

  // Leg walk cycle
  const legSwing = Math.sin(f * Math.PI / 2) * 4;

  // Legs
  ctx.fillStyle = '#1e40af'; // dark blue trousers
  if (player.isMoving) {
    // Left leg
    ctx.fillRect(sx - 7, sy + 2, 5, 10 + legSwing);
    // Right leg
    ctx.fillRect(sx + 2, sy + 2, 5, 10 - legSwing);
  } else {
    ctx.fillRect(sx - 7, sy + 2, 5, 10);
    ctx.fillRect(sx + 2, sy + 2, 5, 10);
  }

  // Safety boots
  ctx.fillStyle = '#292524';
  ctx.fillRect(sx - 8, sy + 10 + (player.isMoving ? legSwing : 0), 6, 4);
  ctx.fillRect(sx + 2, sy + 10 - (player.isMoving ? legSwing : 0), 6, 4);

  // Body / Hi-vis vest
  ctx.fillStyle = '#ea580c'; // orange hi-vis
  ctx.fillRect(sx - 8, sy - 8, 16, 14);
  // Reflective stripe
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(sx - 8, sy - 2, 16, 2);

  // Arms
  ctx.fillStyle = '#ea580c';
  if (player.isMoving) {
    const armSwing = Math.cos(f * Math.PI / 2) * 5;
    ctx.fillRect(sx - 13, sy - 7 + armSwing, 5, 10);
    ctx.fillRect(sx + 8, sy - 7 - armSwing, 5, 10);
  } else {
    ctx.fillRect(sx - 13, sy - 6, 5, 10);
    ctx.fillRect(sx + 8, sy - 6, 5, 10);
  }

  // Head (skin)
  ctx.fillStyle = '#fcd34d';
  ctx.beginPath();
  ctx.ellipse(sx, sy - 13, 7, 7, 0, 0, Math.PI*2);
  ctx.fill();

  // Face direction
  ctx.fillStyle = '#78350f';
  if (facing === DIR.LEFT || facing === DIR.RIGHT) {
    // Side profile eyes
    const ex = facing === DIR.LEFT ? sx - 4 : sx + 4;
    ctx.beginPath();
    ctx.arc(ex, sy - 13, 1.5, 0, Math.PI*2);
    ctx.fill();
  } else if (facing === DIR.DOWN) {
    // Front face eyes
    ctx.beginPath(); ctx.arc(sx - 3, sy - 13, 1.5, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(sx + 3, sy - 13, 1.5, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(sx, sy - 10, 1.5, 0, Math.PI); ctx.stroke(); // smile
  } else {
    // Back of head — no face
  }

  // Hard hat (yellow)
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.ellipse(sx, sy - 18, 9, 5, 0, Math.PI, 0); // dome
  ctx.fill();
  ctx.fillRect(sx - 11, sy - 18, 22, 3); // brim
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(sx - 2, sy - 20, 4, 2); // vent

  // Safety glasses
  ctx.fillStyle = 'rgba(103,232,249,0.4)';
  ctx.fillRect(sx - 7, sy - 16, 5, 3);
  ctx.fillRect(sx + 2, sy - 16, 5, 3);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 0.5;
  ctx.strokeRect(sx - 7, sy - 16, 5, 3);
  ctx.strokeRect(sx + 2, sy - 16, 5, 3);

  ctx.restore();
}

/**
 * Draw an NPC (plant safety officer / zone guide)
 */
export function drawNPC(ctx, npc, camX, camY, tick) {
  const sx = npc.x - camX;
  const sy = npc.y - camY;
  const bob = Math.sin(tick * 0.05) * 2;

  ctx.save();

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(sx, sy + 11, 9, 3, 0, 0, Math.PI*2);
  ctx.fill();

  // Body — white lab coat
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(sx - 7, sy - 8 + bob, 14, 14);

  // Legs
  ctx.fillStyle = '#475569';
  ctx.fillRect(sx - 6, sy + 4 + bob, 5, 9);
  ctx.fillRect(sx + 1, sy + 4 + bob, 5, 9);

  // Shoes
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(sx - 7, sy + 11 + bob, 6, 4);
  ctx.fillRect(sx + 1, sy + 11 + bob, 6, 4);

  // Head
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.ellipse(sx, sy - 14 + bob, 7, 7.5, 0, 0, Math.PI*2);
  ctx.fill();

  // Eyes (front facing)
  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.arc(sx - 2.5, sy - 14 + bob, 1.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(sx + 2.5, sy - 14 + bob, 1.5, 0, Math.PI*2); ctx.fill();

  // Hard hat (white — safety officer)
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(sx, sy - 20 + bob, 9, 5, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(sx - 11, sy - 20 + bob, 22, 3);
  ctx.fillStyle = '#10b981';
  ctx.fillRect(sx - 2, sy - 22 + bob, 4, 2);

  // Clipboard
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(sx + 7, sy - 5 + bob, 8, 10);
  ctx.fillStyle = '#fff';
  ctx.fillRect(sx + 8, sy - 4 + bob, 6, 8);
  ctx.fillStyle = '#64748b';
  ctx.font = '4px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('HSE', sx + 8.5, sy - 1 + bob);
  ctx.fillText('////', sx + 8.5, sy + 2 + bob);

  // Speech bubble (pulsing)
  if (Math.floor(tick / 60) % 3 !== 2) {
    const bx = sx + 12, by = sy - 28 + bob;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.roundRect(bx, by, 32, 14, 4);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(bx + 2, by + 14);
    ctx.lineTo(bx - 4, by + 20);
    ctx.lineTo(bx + 8, by + 14);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 7px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Press E', bx + 16, by + 7);
    ctx.fillText('to talk', bx + 16, by + 13);
  }

  ctx.restore();
}
