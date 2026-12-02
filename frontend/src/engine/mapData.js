/**
 * PLANT MAP DEFINITION
 * Top-down 2D tile map of the industrial plant.
 * 
 * Tile legend:
 *  0  = wall / solid obstacle
 *  1  = floor (walkable, grey concrete)
 *  2  = floor (walkable, dark metal grating)
 *  3  = pipe horizontal (decorative, no collision)
 *  4  = pipe vertical
 *  5  = water tank (decorative)
 *  6  = control panel (interactive)
 *  7  = door/open corridor
 *  8  = warning stripe floor
 *  9  = safety sign (wall)
 * 
 * The map is 80 tiles wide × 60 tiles tall.
 * Each tile = 32px.
 * Total world size = 2560 × 1920 px
 */

export const TILE_SIZE = 32;
export const MAP_COLS = 80;
export const MAP_ROWS = 60;

// Zone definitions (pixel coordinates of zone hotspot centres and trigger radii)
export const ZONES = {
  ETP: {
    id: 'ETP', level: 1, name: 'Effluent Treatment Plant',
    tileX: 10, tileY: 10, width: 18, height: 14,
    entryTile: { x: 18, y: 16 },
    color: '#0ea5e9', accentColor: '#0284c7',
    icon: '💧',
    description: 'Water Quality & Treatment Operations Bay',
    missionCount: 3,
    npcTile: { x: 15, y: 13 },
  },
  AIR: {
    id: 'AIR', level: 2, name: 'Boiler House & Stack Emissions',
    tileX: 32, tileY: 5, width: 20, height: 16,
    entryTile: { x: 32, y: 20 },
    color: '#f97316', accentColor: '#ea580c',
    icon: '🏭',
    description: 'Flue Gas Monitoring & Air Pollution Control Sector',
    missionCount: 2,
    npcTile: { x: 40, y: 11 },
  },
  NOISE: {
    id: 'NOISE', level: 3, name: 'Compressor Bay & Acoustic Zone',
    tileX: 56, tileY: 8, width: 18, height: 14,
    entryTile: { x: 56, y: 21 },
    color: '#a855f7', accentColor: '#9333ea',
    icon: '🔊',
    description: 'Noise Control & Sustainability Hub',
    missionCount: 2,
    npcTile: { x: 63, y: 13 },
  },
  INCIDENT: {
    id: 'INCIDENT', level: 4, name: 'Machinery & Incident Investigation Bay',
    tileX: 10, tileY: 34, width: 18, height: 14,
    entryTile: { x: 18, y: 34 },
    color: '#ef4444', accentColor: '#dc2626',
    icon: '⚠️',
    description: 'Accident Causation, Reliability & Factories Act',
    missionCount: 2,
    npcTile: { x: 15, y: 40 },
  },
  REACTOR: {
    id: 'REACTOR', level: 5, name: 'High-Hazard Reactor Bay',
    tileX: 32, tileY: 30, width: 20, height: 18,
    entryTile: { x: 32, y: 47 },
    color: '#f59e0b', accentColor: '#d97706',
    icon: '⚗️',
    description: 'HAZOP, FTA & Process Safety Analysis Room',
    missionCount: 2,
    npcTile: { x: 41, y: 38 },
  },
  LAB: {
    id: 'LAB', level: 6, name: 'BIS Quality & Standards Lab',
    tileX: 56, tileY: 32, width: 18, height: 16,
    entryTile: { x: 56, y: 47 },
    color: '#10b981', accentColor: '#059669',
    icon: '🏅',
    description: 'Bureau of Indian Standards Certification Audit',
    missionCount: 2,
    npcTile: { x: 63, y: 40 },
  },
};

// Player start position (tile coords)
export const PLAYER_START = { x: 38, y: 26 };

/**
 * Generate the tile map procedurally from zone definitions.
 * Returns a flat Uint8Array of size MAP_ROWS * MAP_COLS.
 */
export function buildTileMap() {
  const map = new Uint8Array(MAP_ROWS * MAP_COLS).fill(0); // start all walls

  const setTile = (tx, ty, tileId) => {
    if (tx >= 0 && tx < MAP_COLS && ty >= 0 && ty < MAP_ROWS) {
      map[ty * MAP_COLS + tx] = tileId;
    }
  };

  const fillRect = (tx, ty, w, h, tileId) => {
    for (let y = ty; y < ty + h; y++)
      for (let x = tx; x < tx + w; x++)
        setTile(x, y, tileId);
  };

  // ── CORRIDORS & CENTRAL PLAZA ────────────────────────────────────────────
  // Central horizontal corridor
  fillRect(0, 23, 80, 7, 1);
  // Central vertical corridor (left side)
  fillRect(18, 0, 6, 60, 1);
  // Central vertical corridor (right side)  
  fillRect(54, 0, 6, 60, 1);
  // Middle vertical corridor
  fillRect(36, 0, 8, 60, 1);
  // Central plaza (hub)
  fillRect(28, 20, 24, 20, 2);

  // ── ZONE INTERIORS ───────────────────────────────────────────────────────
  Object.values(ZONES).forEach(zone => {
    // Fill zone interior with floor
    fillRect(zone.tileX + 1, zone.tileY + 1, zone.width - 2, zone.height - 2, 2);
    // Zone border walls stay 0 except for entry
    // Draw zone border (overwrite floor around edges with wall=0, then clear entry)
  });

  // ── ETP ZONE (top-left) ──────────────────────────────────────────────────
  // Water tanks: solid blocks at specific positions
  fillRect(11, 11, 3, 3, 0); // tank 1 (solid obstacle)
  fillRect(16, 11, 3, 3, 0); // tank 2
  // Control panel row
  setTile(12, 20, 6); setTile(14, 20, 6); setTile(16, 20, 6);
  // Pipe run
  for (let x = 11; x < 20; x++) setTile(x, 15, 3);

  // ── AIR / BOILER ZONE (top-middle-right) ─────────────────────────────────
  fillRect(35, 7, 4, 7, 0); // boiler stack (solid)
  fillRect(40, 7, 4, 7, 0); // stack 2
  fillRect(46, 7, 4, 7, 0); // stack 3
  // Control panels
  for (let x = 33; x < 52; x += 3) setTile(x, 18, 6);
  // Pipe network
  for (let y = 7; y < 18; y++) setTile(34, y, 4);
  for (let y = 7; y < 18; y++) setTile(50, y, 4);

  // ── NOISE / COMPRESSOR ZONE (top-right) ──────────────────────────────────
  fillRect(58, 10, 4, 4, 0); // compressor 1
  fillRect(64, 10, 4, 4, 0); // compressor 2
  fillRect(70, 10, 4, 4, 0); // compressor 3
  for (let x = 58; x < 75; x++) setTile(x, 15, 3);

  // ── INCIDENT BAY (bottom-left) ────────────────────────────────────────────
  fillRect(12, 36, 5, 5, 0); // heavy machinery block
  fillRect(19, 36, 4, 5, 0); // conveyor
  for (let x = 11; x < 23; x++) setTile(x, 44, 8); // warning floor stripe
  for (let x = 11; x < 23; x += 3) setTile(x, 35, 6);

  // ── REACTOR ZONE (bottom-centre) ─────────────────────────────────────────
  fillRect(39, 33, 5, 5, 0); // main reactor vessel
  fillRect(35, 36, 3, 3, 0); // condenser
  fillRect(45, 36, 3, 3, 0); // heat exchanger
  for (let x = 33; x < 52; x += 2) setTile(x, 44, 8);
  for (let y = 32; y < 46; y++) setTile(37, y, 4);
  for (let y = 32; y < 46; y++) setTile(50, y, 4);
  for (let x = 33; x <= 52; x += 3) setTile(x, 32, 6);
  for (let x = 33; x <= 52; x += 3) setTile(x, 45, 6);

  // ── LAB ZONE (bottom-right) ───────────────────────────────────────────────
  fillRect(58, 34, 5, 4, 0); // lab bench 1
  fillRect(66, 34, 5, 4, 0); // lab bench 2
  fillRect(58, 40, 5, 4, 0); // equipment rack
  fillRect(66, 40, 5, 4, 0);
  for (let x = 57; x < 75; x++) setTile(x, 44, 8);

  // ── SAFETY SIGNS on walls ────────────────────────────────────────────────
  // Scatter safety signs along corridors
  [20, 28, 46, 65, 15, 70].forEach((x, i) => setTile(x, 22, 9));
  [24, 36, 52, 20, 44, 68].forEach((x, i) => setTile(x, 25, 9));

  return map;
}

export const isSolid = (map, tx, ty) => {
  if (tx < 0 || tx >= MAP_COLS || ty < 0 || ty >= MAP_ROWS) return true;
  return map[ty * MAP_COLS + tx] === 0;
};

export const getTile = (map, tx, ty) => {
  if (tx < 0 || tx >= MAP_COLS || ty < 0 || ty >= MAP_ROWS) return 0;
  return map[ty * MAP_COLS + tx];
};
