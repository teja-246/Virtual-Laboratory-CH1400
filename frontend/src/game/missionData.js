/**
 * Complete mission data for all 6 zones.
 * Each zone has:
 *  - sop: briefing text before entering
 *  - missions: array of mission objects
 * 
 * Each mission has:
 *  - id, title, type (scenario | calibration | sequencer | match | calculate)
 *  - storyText: atmospheric scene-setting text
 *  - alarmText: the actual incident description
 *  - options / data: mission-specific content
 */

export const MISSION_DATA = {
  ETP: {
    icon: '💧', color: '#0ea5e9',
    sop: {
      title: 'ETP Bay — Pre-Entry Safety Briefing',
      lines: [
        '⚡ Always wear chemical splash goggles and nitrile gauntlets near dosing tanks.',
        '📊 Key discharge limits: BOD₅ < 30 mg/L · COD < 250 mg/L · TSS < 100 mg/L · pH 5.5–9.0',
        '🚨 NEVER send untreated acid (pH < 6) directly into the biological aeration basin.',
        '💡 Dissolved Oxygen in aeration basin must remain 1.5–2.5 mg/L at all times.',
        '📋 IS 10500:2012 governs drinking water; CPCB Inland Surface norms govern effluent.'
      ]
    },
    missions: [
      {
        id: 'etp-1',
        title: 'Mission 1: Acid Shock — Equalization Basin',
        type: 'scenario',
        storyText: 'You enter the ETP control room. The in-line pH probe in the raw effluent channel begins blaring — a strident siren floods the bay.',
        alarmText: '🚨 EMERGENCY: Upstream unit discharged 5,000 L of acid wash liquor! Inlet pH reads 3.1. The stream is heading straight for the Activated Sludge Basin at 120 m³/hr.',
        options: [
          {
            id: 'a', label: 'Open bypass valve → send stream directly to stormwater canal.',
            correct: false,
            feedback: '❌ VIOLATION! Discharging pH 3.1 effluent to stormwater violates the Water Act, 1974 §24. Aquatic kill, criminal prosecution, and plant shutdown result.'
          },
          {
            id: 'b', label: 'Divert to Emergency Equalization Tank → start agitators → auto-dose Lime Slurry to buffer pH 7.0.',
            correct: true,
            feedback: '✅ CORRECT! Equalization dampens the hydraulic shock; lime neutralisation raises pH to safe range (6–8) before the bioreactor — protecting the living biomass culture.'
          },
          {
            id: 'c', label: 'Increase aeration blower speed to volatilise the acid out.',
            correct: false,
            feedback: '❌ WRONG! Mineral acids do not volatilise by air stripping. The low pH will lyse bacterial cell walls, destroying BOD removal capability for days.'
          }
        ]
      },
      {
        id: 'etp-2',
        title: 'Mission 2: Coagulant Dosing Optimisation',
        type: 'scenario',
        storyText: 'You walk to the clarifier control console. Turbidity of the settled effluent is spiking on the SCADA screen.',
        alarmText: '📟 High turbidity alarm: TSS 420 mg/L (limit: 100 mg/L). Jar test shows optimum at 45 mg/L Alum dosage at pH 6.8.',
        options: [
          {
            id: 'a', label: 'Triple alum to 135 mg/L for maximum removal speed.',
            correct: false,
            feedback: '❌ Charge reversal occurs. Overdosing causes re-stabilisation of colloids — turbidity worsens and excess sludge volume balloons.'
          },
          {
            id: 'b', label: 'Set metering pump to 45 mg/L Alum + 1.5 mg/L anionic polymer at G=700 s⁻¹ rapid mix, then G=30 s⁻¹ flocculation.',
            correct: true,
            feedback: '✅ PERFECT! Velocity gradient sequencing ensures rapid dispersion then slow bridging coagulation — optimal floc settling per Stokes\' Law.'
          },
          {
            id: 'c', label: 'Stop coagulant and rely on plain gravity settling for 24 hrs.',
            correct: false,
            feedback: '❌ Colloidal particles are electrostatically stabilised. Sub-micron colloids take weeks to settle without charge destabilisation. Effluent will massively exceed limits.'
          }
        ]
      },
      {
        id: 'etp-3',
        title: 'Mission 3: Wastewater Treatment Train — Sequence the Units',
        type: 'sequencer',
        storyText: 'The plant manager asks you to verify the ETP flow diagram for the new operator manual.',
        alarmText: '📋 Arrange the 6 treatment unit operations in correct order from raw influent → clean discharge.',
        correctOrder: [
          'Bar Screen (Debris Removal)',
          'Grit Chamber (Mineral Silt)',
          'Equalization & Neutralisation Tank',
          'Coagulation–Flocculation Basin',
          'Activated Sludge Aeration Tank',
          'Secondary Clarifier + UV Disinfection'
        ],
        shuffled: [
          'Activated Sludge Aeration Tank',
          'Bar Screen (Debris Removal)',
          'Secondary Clarifier + UV Disinfection',
          'Equalization & Neutralisation Tank',
          'Coagulation–Flocculation Basin',
          'Grit Chamber (Mineral Silt)'
        ]
      }
    ]
  },

  AIR: {
    icon: '🏭', color: '#f97316',
    sop: {
      title: 'Boiler House & Stack Emissions — Pre-Entry Briefing',
      lines: [
        '⚡ NEVER operate ESP when CO > 1.5% (explosion risk) or below gas dew point (acid corrosion).',
        '🔒 Always LOTO the T/R set and ground collection plates before opening ESP inspection doors.',
        '📊 Stack limits: PM < 50 mg/Nm³ · SO₂ < 100 mg/Nm³ · NOₓ < 100 mg/Nm³',
        '👃 Wear full-face respirator with P100 + acid gas cartridge near scrubber liquor tanks.',
        '📋 CPCB stack emission norms and NAAQS 2009 govern ambient and point source limits.'
      ]
    },
    missions: [
      {
        id: 'air-1',
        title: 'Mission 1: ESP Spark-Rate Trip — Boiler Load Surge',
        type: 'scenario',
        storyText: 'The boiler load has surged to 95%. You rush into the ESP control room — the opacity monitor has jumped from 8% to 48%, and the T/R alarm is screaming.',
        alarmText: '🚨 ESP Field #1 T/R tripping on overcurrent! Spark rate: 160 sparks/min. Stack PM: 210 mg/Nm³ (limit: 50 mg/Nm³).',
        options: [
          {
            id: 'a', label: 'Bypass the ESP — vent flue gas directly up bypass stack to protect the transformer.',
            correct: false,
            feedback: '❌ SEVERE VIOLATION! Bypassing emission controls releases hundreds of kg of fly ash. Immediate regulatory shutdown and public health emergency.'
          },
          {
            id: 'b', label: 'Reduce T/R primary voltage to stabilise spark rate at 30–50 sparks/min, activate hopper heaters, optimise rapping frequency.',
            correct: true,
            feedback: '✅ PRECISE CONTROL! Operating near critical spark threshold maximises field strength without arc short-circuits. Hopper heaters prevent back-corona and ash bridging.'
          },
          {
            id: 'c', label: 'Spray cold water into the ESP inlet duct to cool the gas stream.',
            correct: false,
            feedback: '❌ CATASTROPHIC! Water in high-voltage ESP chambers causes electrical flashovers, corrosive H₂SO₄ condensation, and catastrophic ash cake clumping.'
          }
        ]
      },
      {
        id: 'air-2',
        title: 'Mission 2: Tune the Scrubber & ESP to Compliance',
        type: 'calibration',
        storyText: 'CEMS shows SO₂ at 280 mg/Nm³ and PM at 185 mg/Nm³. The plant will face an Enforcement Notice in 2 hours unless both are brought within legal limits.',
        alarmText: '🏭 Calibrate three control parameters to bring Stack PM < 50 mg/Nm³ and SO₂ < 100 mg/Nm³.',
        controls: [
          { id: 'esp', label: 'ESP Corona Voltage (kV)', min: 10, max: 60, initial: 25, unit: 'kV', effect: 'pm', coefficient: 2.8, baseline: 180 },
          { id: 'caustic', label: 'NaOH Caustic Dosing (L/hr)', min: 10, max: 110, initial: 40, unit: 'L/hr', effect: 'so2', coefficient: 3.1, baseline: 340 },
          { id: 'pulse', label: 'Baghouse Pulse Interval (sec)', min: 15, max: 80, initial: 60, unit: 'sec', effect: 'pm_pulse', coefficient: 0.4, baseline: 0 }
        ],
        targets: { pm: 50, so2: 100 }
      }
    ]
  },

  NOISE: {
    icon: '🔊', color: '#a855f7',
    sop: {
      title: 'Compressor Bay — Pre-Entry Briefing',
      lines: [
        '👂 Areas >85 dB(A) MUST have hearing protection warning signs. Use certified ear defenders (NRR ≥ 25 dB).',
        '📊 CPCB Industrial Limit: 75 dB(A) day / 70 dB(A) night. OSHA PEL: 90 dB(A) 8-hr TWA.',
        '🧮 Decibels add LOGARITHMICALLY: two 88 dB machines → 91 dB (not 176 dB).',
        '⚠️ NEVER store strong acids next to cyanides (generates HCN gas) or oxidisers near solvents.',
        '🧯 Spill kits must be within 15 m of all hazardous storage areas.'
      ]
    },
    missions: [
      {
        id: 'noise-1',
        title: 'Mission 1: Compressor Noise Dosimetry Crisis',
        type: 'calculate',
        storyText: 'You enter the compressor bay. The operator shows you the dosimeter readings — she works an 8-hour shift here every day.',
        alarmText: '🔊 Three machines running simultaneously: Centrifugal Pump (84 dB) + Cooling Tower Fan (84 dB) + Steam Turbine (87 dB). What is the combined exposure?',
        question: 'Calculate combined dB(A) level and identify the correct action:',
        options: [
          {
            id: 'a', label: 'Combined = 84+84+87 = 255 dB(A). No action needed as none exceed 300 dB.',
            correct: false,
            feedback: '❌ Decibels are LOGARITHMIC, not arithmetic. Linear addition is physically meaningless for sound levels.'
          },
          {
            id: 'b', label: 'Combined ≈ 90.2 dB(A) [= 10·log₁₀(10^8.4+10^8.4+10^8.7)]. Exceeds OSHA 90 dB(A) PEL — mandatory engineering controls + hearing protection required.',
            correct: true,
            feedback: '✅ CORRECT! 90.2 dB(A) exceeds both the 85 dB(A) Action Level AND the 90 dB(A) PEL. Acoustic enclosures + elastomeric isolators + dual ear protection are mandatory.'
          },
          {
            id: 'c', label: 'Each source is below 90 dB(A) individually — no hearing protection necessary.',
            correct: false,
            feedback: '❌ DANGEROUS! You must calculate the COMBINED level. Two 84 dB sources produce 87 dB; adding 87 dB produces ≈90.2 dB — exceeding OSHA\'s PEL.'
          }
        ]
      },
      {
        id: 'noise-2',
        title: 'Mission 2: Solvent Spill Emergency',
        type: 'scenario',
        storyText: 'Red alert in the hazardous waste yard. A forklift has punctured a 200-litre drum of spent xylene solvent.',
        alarmText: '⚠️ SPILL INCIDENT: Xylene is flowing across the concrete apron toward the stormwater drain. Workers are evacuating.',
        options: [
          {
            id: 'a', label: 'Deploy magnetic drain covers + polypropylene absorbent booms → eliminate ignition sources → apply inert absorbent → transfer to salvage drum.',
            correct: true,
            feedback: '✅ EXEMPLARY HAZMAT RESPONSE! Blocking the stormwater drain prevents flammable hydrocarbon vapours from entering sewers where explosions can occur. Correct spill response per Hazardous Waste Rules, 2016.'
          },
          {
            id: 'b', label: 'Wash the spill down the rainwater drain with a fire hose to clear the yard.',
            correct: false,
            feedback: '❌ SEVERE ENVIRONMENTAL CRIME! Flushing xylene into storm sewers violates Hazardous Waste Management Rules 2016, creates flash-fire hazards, and contaminates municipal water.'
          }
        ]
      }
    ]
  },

  INCIDENT: {
    icon: '⚠️', color: '#ef4444',
    sop: {
      title: 'Machinery Bay — Pre-Entry Safety Briefing',
      lines: [
        '🔒 LOCKOUT-TAGOUT (LOTO) is mandatory before any machinery maintenance (Factories Act §22).',
        '🛡️ All moving parts must have fixed interlocked guards per Factories Act §21.',
        '📋 Accident investigation reports must be filed within 48 hours of a reportable injury.',
        '📊 System reliability in parallel: R_sys = 1−(1−R₁)(1−R₂). Two 90% components → 99% system R.',
        '⚠️ Heinrich\'s Domino: break the THIRD domino (Unsafe Act/Condition) to prevent injury.'
      ]
    },
    missions: [
      {
        id: 'incident-1',
        title: 'Mission 1: Machinery Accident — Domino Investigation',
        type: 'scenario',
        storyText: 'Red emergency lights flash in the machinery bay. A maintenance technician suffered severe lacerations — a rotating shaft caught his loose sleeve.',
        alarmText: '🚨 ACCIDENT: Machine guard removed during last shift maintenance and NOT replaced. Worker\'s sleeve caught in unguarded rotating shaft of granulator.',
        options: [
          {
            id: 'a', label: 'Issue a disciplinary warning for carelessness and resume operations.',
            correct: false,
            feedback: '❌ FAILED ROOT CAUSE ANALYSIS! Blaming the victim ignores systemic failures: missing Factories Act §21 guard, absent LOTO verification, and no pre-start checklist. This approach violates investigation best practice.'
          },
          {
            id: 'b', label: 'Identify Domino #3 → install interlocked guards (§21) → establish guard verification procedure → enforce PPE dress code → review LOTO compliance.',
            correct: true,
            feedback: '✅ MASTERFUL ANALYSIS! Removing Heinrich\'s Third Domino (Unsafe Condition: unguarded shaft) makes the accident chain physically impossible regardless of human factors upstream.'
          }
        ]
      },
      {
        id: 'incident-2',
        title: 'Mission 2: Safety System Reliability Design',
        type: 'scenario',
        storyText: 'You are reviewing the emergency reactor quench valve design. The safety requirement demands ≥99% system reliability.',
        alarmText: '🔧 Single quench valve reliability: R = 0.90 (10% failure on demand). Target: R_sys ≥ 0.99. How do you achieve this?',
        options: [
          {
            id: 'a', label: 'Install two valves in SERIES: R_sys = 0.90 × 0.90 = 0.81 (81%).',
            correct: false,
            feedback: '❌ DANGEROUS DESIGN FLAW! Series configuration REDUCES reliability — both valves must succeed. 81% is far below the 99% safety requirement.'
          },
          {
            id: 'b', label: 'Install two valves in PARALLEL: R_sys = 1−(1−0.90)(1−0.90) = 1−0.01 = 0.99 (99%).',
            correct: true,
            feedback: '✅ CORRECT ENGINEERING! Parallel redundancy squares the unreliability (0.10 × 0.10 = 0.01), lifting system reliability from 90% to exactly 99% — meeting the SIL requirement.'
          }
        ]
      }
    ]
  },

  REACTOR: {
    icon: '⚗️', color: '#f59e0b',
    sop: {
      title: 'Reactor Bay — CRITICAL Pre-Entry Briefing',
      lines: [
        '🔥 NEVER tamper with rupture discs or Safety Relief Valves. Tell-tale pressure must read ZERO.',
        '🌡️ Exothermic reactions without cooling → thermal runaway → BLEVE. Immediate quench protocols apply.',
        '📋 Hot work permits require LEL testing < 1% of Lower Explosive Limit before sign-off.',
        '☣️ Toxic chemical transfers → Level B/A encapsulating suit + positive-pressure SCBA.',
        '📊 OSHA PSM §1910.119 & IEC 61882 govern HAZOP and process hazard analysis requirements.'
      ]
    },
    missions: [
      {
        id: 'reactor-1',
        title: 'Mission 1: HAZOP — Cooling Water Loss',
        type: 'hazop',
        storyText: 'You join the HAZOP review team at the reactor table. Node: Reactor R-201 Cooling Jacket. The team applies the guide word "NO" to Parameter "FLOW".',
        alarmText: '📋 HAZOP Deviation: NO FLOW of cooling water to reactor jacket during exothermic polymerisation. What are the worst-case consequence and required safeguards?',
        options: [
          {
            id: 'a', label: 'Consequence: Reaction slows. Safeguard: Operator checks at next hourly log.',
            correct: false,
            feedback: '❌ FATAL MISCONCEPTION! Exothermic polymerisation without cooling causes thermal runaway → solvent boil → vapour cloud → catastrophic BLEVE. Hourly logs are woefully inadequate.'
          },
          {
            id: 'b', label: 'Consequence: Thermal runaway → overpressure → BLEVE. Safeguards: Dual redundant cooling pumps on emergency power + high-temp quench inhibitor + rupture disc to flare.',
            correct: true,
            feedback: '✅ COMPREHENSIVE HAZOP RIGOR! Identifying catastrophic worst-case and specifying defence-in-depth IPLs is the cornerstone of OSHA PSM and IEC 61882. Well done.'
          }
        ]
      },
      {
        id: 'reactor-2',
        title: 'Mission 2: Fault Tree Analysis — Toxic Release',
        type: 'scenario',
        storyText: 'The process safety engineer hands you an FTA worksheet. The Top Event is: "Toxic gas release from scrubber stack".',
        alarmText: '🌳 FTA AND Gate: Top Event occurs if BOTH → [Rupture Disc Burst] AND [Scrubber Pump Failure]. P(Burst)=0.04, P(Pump fail)=0.05. Calculate Top Event probability.',
        options: [
          {
            id: 'a', label: 'P = 0.04 + 0.05 = 0.09 (9% per year). Use OR gate addition.',
            correct: false,
            feedback: '❌ WRONG GATE! Adding applies to OR gates (either failure triggers event). For an AND gate, BOTH must co-occur: P = P₁ × P₂.'
          },
          {
            id: 'b', label: 'P = 0.04 × 0.05 = 0.002 (0.2% per year). AND gate requires simultaneous occurrence of independent events.',
            correct: true,
            feedback: '✅ CORRECT FTA MATH! AND gate = product of independent probabilities. P=0.002 demonstrates the power of Independent Protection Layers (IPLs) — each layer multiplies risk reduction.'
          }
        ]
      }
    ]
  },

  LAB: {
    icon: '🏅', color: '#10b981',
    sop: {
      title: 'BIS Standards Lab — Pre-Entry Briefing',
      lines: [
        '📋 Genuine ISI marks: IS number + official monogram + 7-digit CM/L license code.',
        '⚖️ BIS Act, 2016: misuse of ISI mark is a cognizable criminal offence.',
        '🏅 IS 14489:1998 — Code of Practice for Occupational Safety and Health Audit (20 elements).',
        '🦺 Counterfeit PPE can crack at <20 J impact (IS 2925 requires >100 J for safety helmets).',
        '🌍 ISO 45001 / IS 18001 provide framework for Occupational Health & Safety Management Systems.'
      ]
    },
    missions: [
      {
        id: 'lab-1',
        title: 'Mission 1: Counterfeit Safety Helmet Seizure',
        type: 'scenario',
        storyText: 'A procurement officer stops you outside the stores. A consignment of 200 helmets just arrived — they look like ISI-marked helmets but something is off.',
        alarmText: '🔍 AUDIT FINDING: Helmets bear a stamped ISI-like logo but show NO IS standard number and NO 7-digit CM/L license code. The vendor price is 60% below market.',
        options: [
          {
            id: 'a', label: 'Accept and distribute — a visual logo is good enough for contract workers.',
            correct: false,
            feedback: '❌ CRIMINAL NEGLIGENCE! Counterfeit helmets shatter at <20 J impact. Using unverified PPE violates Factories Act §41 and exposes workers to fatal head injuries. The company bears criminal liability.'
          },
          {
            id: 'b', label: 'Reject and quarantine consignment → verify CM/L license on BIS Care Portal → raise NCR to procurement for vendor de-listing.',
            correct: true,
            feedback: '✅ VIGILANT AUDITING! Under BIS Act 2016, genuine IS 2925 helmets must display: IS Number + ISI monogram + 7-digit CM/L-XXXXXXX licence. BIS Care portal verification is the gold standard.'
          }
        ]
      },
      {
        id: 'lab-2',
        title: 'Mission 2: BIS Standards Matching Exam',
        type: 'match',
        storyText: 'Your final lab exercise before the accreditation sign-off — the safety board examines your knowledge of governing Indian Standards.',
        alarmText: '📚 Match each industrial safety domain to its governing Indian Standard code.',
        pairs: [
          { domain: 'Occupational Safety & Health Audit', code: 'IS 14489' },
          { domain: 'Drinking Water Quality', code: 'IS 10500' },
          { domain: 'Industrial Safety Helmets', code: 'IS 2925' },
          { domain: 'Fire Extinguisher Selection', code: 'IS 2190' },
          { domain: 'Occupational Health & Safety Mgmt System', code: 'IS 18001 / ISO 45001' }
        ]
      }
    ]
  }
};
