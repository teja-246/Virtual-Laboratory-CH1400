/**
 * PLANT INTERACTIVE OBJECTS
 * All equipment, valves, consoles, lockers, and sampling stations
 * located across the 2D industrial plant floor.
 */
import { TILE_SIZE } from '../engine/mapData.js';

export const PLANT_OBJECTS = {
  // ── MODULE 1: EFFLUENT TREATMENT PLANT (ETP) ──────────────────────────
  etp_barscreen: {
    id: 'etp_barscreen',
    zone: 'ETP',
    tileX: 11, tileY: 15,
    name: 'Raw Influent Bar Screen',
    icon: '🚯',
    type: 'lever',
    label: 'Clear Trapped Debris',
    description: 'Coarse bar screen removing plastic waste and rags to protect downstream raw pumps.',
    state: 'normal', // normal | alarm | active | completed
  },
  etp_acid_tank: {
    id: 'etp_acid_tank',
    zone: 'ETP',
    tileX: 14, tileY: 15,
    name: 'Equalization Basin & Lime Dosing Station',
    icon: '🧪',
    type: 'valve',
    label: 'Operate Lime Slurry Valve',
    description: 'Ca(OH)2 dosing system to neutralize acidic influent surges (pH 3.1 -> 7.2) before bioreactor.',
    state: 'alarm',
  },
  etp_coagulant: {
    id: 'etp_coagulant',
    zone: 'ETP',
    tileX: 20, tileY: 12,
    name: 'Coagulation Mixer & Jar Test Station',
    icon: '⚗️',
    type: 'slider',
    label: 'Calibrate Alum Dosage',
    description: 'Rapid-mix chemical destabilization station to aggregate colloidal suspended particles.',
    state: 'normal',
  },
  etp_blower: {
    id: 'etp_blower',
    zone: 'ETP',
    tileX: 16, tileY: 19,
    name: 'Activated Sludge Aeration Blower B-1',
    icon: '💨',
    type: 'switch',
    label: 'Boost Aeration Blower Speed',
    description: 'Provides dissolved oxygen (DO target 1.5 - 2.5 mg/L) for aerobic bacterial digestion of BOD.',
    state: 'normal',
  },
  etp_discharge: {
    id: 'etp_discharge',
    zone: 'ETP',
    tileX: 24, tileY: 16,
    name: 'Final Effluent Discharge Gate & CEMS',
    icon: '🌊',
    type: 'sample',
    label: 'Sample & Authorize Discharge',
    description: 'Online telemetry verifying CPCB limits (BOD < 30 mg/L, COD < 250 mg/L, TSS < 100 mg/L).',
    state: 'normal',
  },

  // ── MODULE 2: BOILER HOUSE & STACK EMISSIONS (AIR) ───────────────────
  air_esp_panel: {
    id: 'air_esp_panel',
    zone: 'AIR',
    tileX: 36, tileY: 14,
    name: 'ESP High-Voltage T/R Control Console',
    icon: '⚡',
    type: 'slider',
    label: 'Calibrate ESP Voltage & Spark Rate',
    description: '45-60 kV DC transformer-rectifier ionizing fly ash particulates onto grounded collection plates.',
    state: 'alarm',
  },
  air_scrubber_pump: {
    id: 'air_scrubber_pump',
    zone: 'AIR',
    tileX: 44, tileY: 15,
    name: 'Venturi Scrubber Alkaline Circulation Pump',
    icon: '🚿',
    type: 'valve',
    label: 'Increase NaOH Caustic Flow',
    description: 'Absorbs acidic SO2 gases by reacting with sodium hydroxide liquor (L/G ratio 2.5 L/m³).',
    state: 'normal',
  },
  air_baghouse: {
    id: 'air_baghouse',
    zone: 'AIR',
    tileX: 48, tileY: 12,
    name: 'Pulse-Jet Baghouse Cleaning Manifold',
    icon: '🎛️',
    type: 'switch',
    label: 'Trigger Reverse-Pulse Jet Cleaning',
    description: 'Clears caked sub-micron fly ash cake from fabric woven filter sleeves to lower differential pressure.',
    state: 'normal',
  },
  air_cems_stack: {
    id: 'air_cems_stack',
    zone: 'AIR',
    tileX: 42, tileY: 6,
    name: 'Main Boiler Stack & CEMS Sensor Suite',
    icon: '🏭',
    type: 'inspect',
    label: 'Audit Stack Continuous Emissions',
    description: 'Optical transmissometer & NDIR sensor verifying PM < 50 mg/Nm³ and SO2 < 100 mg/Nm³.',
    state: 'normal',
  },

  // ── MODULE 3: COMPRESSOR BAY & INDUSTRIAL SUSTAINABILITY (NOISE/WASTE) ─
  noise_ppe_locker: {
    id: 'noise_ppe_locker',
    zone: 'NOISE',
    tileX: 58, tileY: 18,
    name: 'Hearing Protection PPE Station',
    icon: '🎧',
    type: 'locker',
    label: 'Equip Certified Ear Defenders (NRR 28)',
    description: 'Mandatory PPE for entry into noise zones exceeding 85 dB(A) action level.',
    state: 'normal',
  },
  noise_dosimeter: {
    id: 'noise_dosimeter',
    zone: 'NOISE',
    tileX: 66, tileY: 11,
    name: 'Compressor Sound Dosimetry Test Stand',
    icon: '📊',
    type: 'inspect',
    label: 'Measure Logarithmic Decibel Addition',
    description: 'Type 1 Sound Level Meter calculating combined exposure from two 88 dB(A) reciprocating compressors.',
    state: 'alarm',
  },
  noise_enclosure: {
    id: 'noise_enclosure',
    zone: 'NOISE',
    tileX: 62, tileY: 11,
    name: 'Compressor Acoustic Enclosure Mounting Rail',
    icon: '🧱',
    type: 'barrier',
    label: 'Install Sound Attenuation Panels',
    description: 'Perforated mineral wool enclosure attenuating noise transmission path by 18 dB(A).',
    state: 'normal',
  },
  waste_spill_kit: {
    id: 'waste_spill_kit',
    zone: 'NOISE',
    tileX: 72, tileY: 16,
    name: 'Hazmat Spill Response Depot',
    icon: '🧯',
    type: 'locker',
    label: 'Retrieve Drain Seals & Absorbent Booms',
    description: 'Polypropylene booms, vermiculite granules, and magnetic sewer drain covers.',
    state: 'normal',
  },
  waste_leaking_drum: {
    id: 'waste_leaking_drum',
    zone: 'NOISE',
    tileX: 68, tileY: 19,
    name: 'Punctured Spent Xylene Solvent Drum',
    icon: '🛢️',
    type: 'seal',
    label: 'Contain Spill & Block Storm Drain',
    description: '200L drum leaking flammable aromatic solvent towards municipal rainwater culvert.',
    state: 'alarm',
  },

  // ── MODULE 4: MACHINERY FLOOR & INCIDENT INVESTIGATION ─────────────────
  inc_granulator: {
    id: 'inc_granulator',
    zone: 'INCIDENT',
    tileX: 15, tileY: 37,
    name: 'Granulator Rotating Drive Shaft',
    icon: '⚙️',
    type: 'guard',
    label: 'Mount Fixed Interlocked Guard',
    description: 'Exposed high-speed nip point requiring fixed enclosure under Section 21 of The Factories Act 1948.',
    state: 'alarm',
  },
  inc_guard_rack: {
    id: 'inc_guard_rack',
    zone: 'INCIDENT',
    tileX: 13, tileY: 44,
    name: 'Machine Guarding & Interlock Depot',
    icon: '🛡️',
    type: 'locker',
    label: 'Retrieve Interlocked Wire Guard',
    description: 'Heavy steel guards equipped with tamper-proof microswitches to isolate motor on opening.',
    state: 'normal',
  },
  inc_loto_station: {
    id: 'inc_loto_station',
    zone: 'INCIDENT',
    tileX: 20, tileY: 43,
    name: 'Main MCC Electrical Circuit Breaker',
    icon: '🔒',
    type: 'loto',
    label: 'Apply Lockout-Tagout (LOTO)',
    description: 'OSHA 1910.147 and Factories Act §22 hazardous electrical energy isolation before servicing.',
    state: 'normal',
  },
  inc_quench_valves: {
    id: 'inc_quench_valves',
    zone: 'INCIDENT',
    tileX: 22, tileY: 38,
    name: 'Emergency Quench Solenoid Manifold',
    icon: '📐',
    type: 'reliability',
    label: 'Wire Parallel Redundancy Solenoid',
    description: 'Switches single valve (90% reliability) to parallel dual valves to achieve 99.0% system reliability.',
    state: 'normal',
  },

  // ── MODULE 5: HIGH-HAZARD REACTOR BAY (HAZOP / FTA) ───────────────────
  reac_vessel: {
    id: 'reac_vessel',
    zone: 'REACTOR',
    tileX: 41, tileY: 33,
    name: 'Exothermic Polymerization Reactor R-201',
    icon: '☢️',
    type: 'inspect',
    label: 'Inspect Reactor Thermal Runaway Trend',
    description: 'Continuous thermocouple telemetry warning of runaway reaction kinetics and boiling solvent.',
    state: 'alarm',
  },
  reac_cool_pump: {
    id: 'reac_cool_pump',
    zone: 'REACTOR',
    tileX: 36, tileY: 39,
    name: 'Auxiliary Cooling Water Pump P-201B',
    icon: '🔄',
    type: 'switch',
    label: 'Start Backup Cooling Water Pump',
    description: 'HAZOP Safeguard for "NO FLOW" of jacket coolant to arrest thermal runaway.',
    state: 'normal',
  },
  reac_inhibitor: {
    id: 'reac_inhibitor',
    zone: 'REACTOR',
    tileX: 44, tileY: 34,
    name: 'Radical Inhibitor Short-Stop Tank',
    icon: '🧪',
    type: 'valve',
    label: 'Inject Polymerization Inhibitor Quench',
    description: 'Pneumatic injection of para-benzoquinone to instantly scavenge free radicals.',
    state: 'normal',
  },
  reac_rupture_disc: {
    id: 'reac_rupture_disc',
    zone: 'REACTOR',
    tileX: 47, tileY: 39,
    name: 'Rupture Disc & Tell-Tale Pressure Gauge',
    icon: '⏱️',
    type: 'inspect',
    label: 'Inspect Tell-Tale Back-Pressure Gauge',
    description: 'Ensures zero gauge pressure between rupture disc and safety relief valve (SRV).',
    state: 'normal',
  },

  // ── MODULE 6: BIS QUALITY & STANDARDS ACCREDITATION LAB ───────────────
  lab_helmet_box: {
    id: 'lab_helmet_box',
    zone: 'LAB',
    tileX: 60, tileY: 36,
    name: 'Incoming PPE Consignment Pallet',
    icon: '📦',
    type: 'scan',
    label: 'Audit Helmets for BIS ISI Authenticity',
    description: 'Inspect helmets for authentic IS 2925 standard mark and valid 7-digit CM/L license code.',
    state: 'alarm',
  },
  lab_fire_station: {
    id: 'lab_fire_station',
    zone: 'LAB',
    tileX: 60, tileY: 43,
    name: 'Switchgear Fire Extinguisher Bracket',
    icon: '🧯',
    type: 'extinguisher',
    label: 'Replace with CO2 Extinguisher (IS 2190)',
    description: 'Substitutes dangerous conductive water extinguisher with non-conductive CO2 clean gas extinguisher.',
    state: 'normal',
  },
  lab_audit_desk: {
    id: 'lab_audit_desk',
    zone: 'LAB',
    tileX: 68, tileY: 36,
    name: 'Chief Safety Auditor Accreditation Desk',
    icon: '📝',
    type: 'sign',
    label: 'Sign Off IS 14489 Plant Safety Audit',
    description: 'Final statutory clearance verifying comprehensive occupational health and environmental compliance.',
    state: 'normal',
  },
};

/** Get world pixel coordinates for an object */
export function getObjectCoords(obj) {
  return {
    x: obj.tileX * TILE_SIZE + TILE_SIZE / 2,
    y: obj.tileY * TILE_SIZE + TILE_SIZE / 2,
  };
}

/** Check if player is near any interactive object */
export function getNearbyObject(playerX, playerY, maxDist = 48) {
  for (const obj of Object.values(PLANT_OBJECTS)) {
    const coords = getObjectCoords(obj);
    const dist = Math.hypot(playerX - coords.x, playerY - coords.y);
    if (dist <= maxDist) {
      return { obj, dist };
    }
  }
  return null;
}
