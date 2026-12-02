// CH1400: Environment and Safety Engineering - Complete Course Levels Data
// Covers Modules 1 through 6 with full technical accuracy, SOPs, scenarios, and calculations

const levelsData = [
  {
    id: 1,
    moduleNumber: "Module 1",
    title: "Water Quality & Effluent Treatment Plant (ETP)",
    subtitle: "Environmental Engineering & Wastewater Treatment Trains",
    icon: "Droplets",
    badgeReward: "Water Systems Sentinel",
    difficulty: "Fundamental",
    description: "Operate the industrial wastewater treatment train. Balance water quality characteristics, prevent clarifier shock loads, and ensure strict compliance with IS 10500 and CPCB surface discharge standards.",
    sop: {
      overview: "Industrial effluent must undergo multi-stage physical, chemical, and biological unit operations before discharge to prevent aquatic ecosystem collapse and eutrophication.",
      keyStandards: [
        { code: "IS 10500:2012", name: "Indian Standard Drinking Water Specification", limits: "pH: 6.5 - 8.5, Turbidity: < 1 NTU, TDS: < 500 mg/L" },
        { code: "CPCB Inland Surface Water", name: "General Standards for Discharge of Environmental Pollutants", limits: "BOD5: < 30 mg/L, COD: < 250 mg/L, TSS: < 100 mg/L, pH: 5.5 - 9.0" }
      ],
      corePrinciples: [
        "Primary Treatment: Coarse/fine screening and grit chambers physically remove debris and settleable mineral grit.",
        "Equalization Tank: Dampens fluctuations in hydraulic flow rates and neutralizes acidic/alkaline shocks.",
        "Chemical Coagulation & Flocculation: Alum (Al2(SO4)3) or Ferric Chloride destabilizes colloidal surface charges (Zeta potential) to aggregate micro-flocs.",
        "Secondary Biological Treatment: Activated Sludge Process (ASP) uses aerobic heterotrophic bacteria to degrade dissolved organic matter. Dissolved Oxygen (DO) must be maintained at 1.5 - 2.5 mg/L.",
        "Secondary Clarifier: Settles biological biomass (sludge). Sludge Recycle Ratio (RAS) maintains Mean Cell Residence Time (MCRT)."
      ],
      precautions: [
        "NEVER allow influent pH < 6.0 or > 8.5 into biological aeration basins; sudden pH shocks kill the microbial biomass.",
        "Always monitor Dissolved Oxygen (DO) hourly. DO < 1.0 mg/L causes sludge bulking and filamentous bacteria bloom.",
        "Wear chemical splash goggles and nitrile gauntlets when preparing alum and caustic soda dosing tanks."
      ]
    },
    scenarios: [
      {
        id: "m1-s1",
        stage: "Equalization Basin Alarm",
        alertText: "EMERGENCY: Upstream chemical synthesis unit dumped 5,000 L of spent acidic wash liquor into the raw effluent channel! In-line pH probe reads 3.1. Flow rate is 120 m³/hr heading directly towards the Activated Sludge Aeration Basin.",
        riskLevel: "CRITICAL",
        options: [
          {
            id: "opt-1",
            text: "Open bypass valve to send the stream directly to the municipal stormwater canal to save the plant's bio-reactor.",
            isCorrect: false,
            feedback: "VIOLATION! Directly discharging raw acid (pH 3.1) into public stormwater violates Section 24 of the Water (Prevention and Control of Pollution) Act 1974. Heavy legal penalties, criminal prosecution, and ecological kill of aquatic life occur.",
            scorePenalty: 30,
            safetyIndexDelta: -25
          },
          {
            id: "opt-2",
            text: "Divert stream into the Emergency Equalization Basin, start high-shear agitators, and initiate automated Lime Slurry (Ca(OH)2) dosing to buffer pH to 7.0 before feeding the bioreactor.",
            isCorrect: true,
            feedback: "OPTIMAL EHS ACTION! Equalization and neutralization protect the downstream biological activated sludge culture from acute acid shock, preventing biomass mortality and ensuring steady-state microbial degradation.",
            scoreAward: 25,
            safetyIndexDelta: 10
          },
          {
            id: "opt-3",
            text: "Increase aeration blower speed in the biological basin to aerate the acid out through volatilization.",
            isCorrect: false,
            feedback: "INCORRECT! Mineral acids do not volatilize by aeration. The extreme low pH (3.1) will lyse bacterial cell walls, stripping the biological film and causing complete failure of BOD removal.",
            scorePenalty: 20,
            safetyIndexDelta: -15
          }
        ]
      },
      {
        id: "m1-s2",
        stage: "Chemical Coagulation Optimization",
        alertText: "High turbidity (340 NTU) and high colloidal suspended solids (TSS 420 mg/L) detected entering Primary Clarifier. Jar test titration curve indicates optimum destabilization at 45 mg/L Alum dosage at pH 6.8.",
        riskLevel: "MODERATE",
        options: [
          {
            id: "opt-1",
            text: "Triple the alum dosage to 135 mg/L to ensure maximum possible sedimentation speed.",
            isCorrect: false,
            feedback: "INEFFECTIVE & COSTLY! Overdosing coagulant causes charge reversal (re-stabilization of colloidal particles), increasing effluent turbidity, generating toxic excessive chemical sludge, and raising operational costs.",
            scorePenalty: 15,
            safetyIndexDelta: -10
          },
          {
            id: "opt-2",
            text: "Set automated metering pump to deliver 45 mg/L Alum with 1.5 mg/L anionic polyacrylamide flocculant aid in rapid-mix tank (G = 700 s⁻¹), followed by gentle flocculation (G = 30 s⁻¹).",
            isCorrect: true,
            feedback: "PRECISE ENGINEERING! Velocity gradient (G) sequencing ensures rapid micro-crystal dispersion followed by slow bridging/sweep coagulation, maximizing settleability in the primary clarifier.",
            scoreAward: 25,
            safetyIndexDelta: 10
          },
          {
            id: "opt-3",
            text: "Turn off coagulant feed completely and rely solely on plain gravitational sedimentation for 24 hours.",
            isCorrect: false,
            feedback: "FAILED! Colloidal particles possess electrical double layers that repel each other; Stokes' settling velocity for sub-micron colloids requires weeks to settle naturally without chemical charge destabilization.",
            scorePenalty: 15,
            safetyIndexDelta: -10
          }
        ]
      },
      {
        id: "m1-s3",
        stage: "Final Discharge Compliance Check",
        alertText: "State Pollution Control Board (SPCB) mobile inspector arrives at discharge point. Laboratory lab report of treated effluent: pH: 7.2 | BOD5: 22 mg/L | COD: 180 mg/L | TSS: 45 mg/L | Heavy Metals: Non-detectable.",
        riskLevel: "LOW",
        options: [
          {
            id: "opt-1",
            text: "Authorize final discharge through the certified online monitoring telemetry conduit and provide signed laboratory logs to the SPCB officer.",
            isCorrect: true,
            feedback: "COMPLIANT! All parameters meet statutory CPCB limits (BOD5 < 30 mg/L, COD < 250 mg/L, TSS < 100 mg/L, pH 5.5-9.0). Full regulatory compliance verified.",
            scoreAward: 25,
            safetyIndexDelta: 10
          },
          {
            id: "opt-2",
            text: "Dilute the treated effluent 50:50 with fresh groundwater from the borehole to achieve lower readings.",
            isCorrect: false,
            feedback: "ILLEGAL PRACTICE! Dilution of effluent using fresh water to achieve concentration standards is strictly prohibited under CPCB guidelines and depletes precious groundwater reserves.",
            scorePenalty: 25,
            safetyIndexDelta: -20
          }
        ]
      }
    ],
    minigame: {
      type: "sequencer",
      title: "Wastewater Treatment Train Sequencer",
      instruction: "Arrange the 6 treatment units in correct chronological order from raw influent to clean tertiary discharge to achieve 98% contaminant removal.",
      correctOrder: [
        "Bar Screen (Debris Removal)",
        "Grit Chamber (Mineral Silt)",
        "Equalization & Neutralization Tank",
        "Coagulation & Flocculation Basin",
        "Activated Sludge Aeration Tank",
        "Secondary Clarifier & UV Disinfection"
      ],
      availableItems: [
        "Coagulation & Flocculation Basin",
        "Bar Screen (Debris Removal)",
        "Secondary Clarifier & UV Disinfection",
        "Grit Chamber (Mineral Silt)",
        "Activated Sludge Aeration Tank",
        "Equalization & Neutralization Tank"
      ]
    }
  },
  {
    id: 2,
    moduleNumber: "Module 2",
    title: "Atmospheric Emissions & Flue Gas Sector",
    subtitle: "Air Pollution Monitoring & Industrial Control Strategies",
    icon: "Wind",
    badgeReward: "Clean Air Vanguard",
    difficulty: "Intermediate",
    description: "Manage thermal boiler stacks and chemical synthesis exhaust. Calibrate continuous emission monitors (CEMS), resolve Electrostatic Precipitator (ESP) trips, and tune wet scrubbers to curb SOx and particulate matter.",
    sop: {
      overview: "Industrial air emissions comprise criteria particulates (PM10, PM2.5) and gaseous pollutants (SOx, NOx, CO, VOCs). Industrial emissions must adhere to National Ambient Air Quality Standards (NAAQS) and stack-specific CPCB limits.",
      keyStandards: [
        { code: "CPCB Stack Emission Norm", name: "Thermal & Industrial Boiler Particulate Standard", limits: "Particulate Matter: < 50 mg/Nm³, SO2: < 100 mg/Nm³, NOx: < 100 mg/Nm³" },
        { code: "NAAQS 2009", name: "National Ambient Air Quality Standards (Industrial 24-hr)", limits: "PM10: 100 µg/m³, PM2.5: 60 µg/m³, SO2: 80 µg/m³, NO2: 80 µg/m³" }
      ],
      corePrinciples: [
        "Particulate Control - Cyclones: Centrifugal acceleration forces particles > 10 µm to the outer wall and hopper. High efficiency as pre-cleaners.",
        "Particulate Control - Electrostatic Precipitator (ESP): High DC voltage (40-70 kV) ionizes gas, creating corona discharge. Particles acquire negative charge and migrate to grounded collecting plates. Mechanical rappers dislodge accumulated ash.",
        "Particulate Control - Fabric Filters (Baghouse): Porous fabric woven bags collect fine sub-micron dust. Pulse-jet reverse air cleaning clears filter cake based on differential pressure (ΔP).",
        "Gaseous Control - Wet Scrubbers: Venturi and packed tower scrubbers contact acidic gases (SO2, HCl) with alkaline liquid (NaOH/Ca(OH)2) based on liquid-to-gas (L/G) mass transfer ratios.",
        "Monitoring Instrumentation: Isokinetic sampling ensures sample velocity matches duct gas velocity to prevent inertial bias. NDIR detects CO/CO2, Chemiluminescence detects NOx, UV Fluorescence detects SO2."
      ],
      precautions: [
        "Do not operate ESP when gas temperature is below dew point (causes acid condensation and severe corrosion) or when combustible gases (CO > 1.5%) accumulate (explosion risk).",
        "Always isolate and lockout-tagout (LOTO) high-voltage transformer-rectifier (T/R) sets and ground collection plates before opening ESP inspection doors.",
        "Wear full-face chemical cartridge respirators rated for acid gases and particulate filters (P100) near scrubber liquor pumps."
      ]
    },
    scenarios: [
      {
        id: "m2-s1",
        stage: "Electrostatic Precipitator (ESP) Spark-Rate Alarm",
        alertText: "BOILER HOUSE ALERT: Boiler load surged to 95%. ESP field #1 Transformer-Rectifier (T/R) controller is tripping on overcurrent. Spark rate jumped to 160 sparks/minute. Stack opacity monitor jumped from 8% to 48%, particulate emissions reading 210 mg/Nm³ (Limit: 50 mg/Nm³).",
        riskLevel: "CRITICAL",
        options: [
          {
            id: "opt-1",
            text: "Bypass the ESP completely and vent flue gas directly up the bypass stack to prevent electrical damage to the transformer.",
            isCorrect: false,
            feedback: "VIOLATION! Bypassing emission control equipment releases hundreds of kilograms of fly ash into the atmosphere, causing immediate public health emergencies, acute respiratory distress in surrounding communities, and regulatory shutdown.",
            scorePenalty: 30,
            safetyIndexDelta: -30
          },
          {
            id: "opt-2",
            text: "Reduce T/R primary voltage setpoint slightly to stabilize spark rate to 30-50 sparks/min, activate hopper heating elements to prevent cold-end moisture condensation, and optimize plate rapping frequency.",
            isCorrect: true,
            feedback: "EXCELLENT CONTROL! Operating near the critical spark threshold (30-50 sparks/min) maintains maximum electrical field strength without arc short-circuits. Hopper heating prevents moisture-bridging and back-corona.",
            scoreAward: 30,
            safetyIndexDelta: 15
          },
          {
            id: "opt-3",
            text: "Spray large volumes of cold water directly into the ESP inlet duct to cool down the gas.",
            isCorrect: false,
            feedback: "DISASTROUS! Injecting liquid water into high-voltage ESP chambers causes catastrophic electrical flashovers, severe ash cake clumping on electrodes, and corrosive sulfuric acid condensation.",
            scorePenalty: 25,
            safetyIndexDelta: -25
          }
        ]
      },
      {
        id: "m2-s2",
        stage: "Wet Scrubber Acid Gas Breakthrough",
        alertText: "Continuous Emission Monitoring System (CEMS) triggers high SO2 alarm: Stack sensor registers 280 mg/Nm³ (Regulatory limit: 100 mg/Nm³). Scrubber recycle tank pH sensor reads 4.2 (Target: 7.5 - 8.5).",
        riskLevel: "HIGH",
        options: [
          {
            id: "opt-1",
            text: "Increase sodium hydroxide (NaOH) caustic dosing pump stroke and verify Liquid-to-Gas (L/G) ratio is maintained at 2.5 L/m³ with all spray nozzles unclogged.",
            isCorrect: true,
            feedback: "CORRECT! Restoring alkaline pH converts dissolved SO2 into sodium bisulfite (NaHSO3) and sodium sulfite (Na2SO3), maximizing mass transfer driving force and restoring stack compliance.",
            scoreAward: 25,
            safetyIndexDelta: 10
          },
          {
            id: "opt-2",
            text: "Switch off the CEMS alarm buzzer and wait for the shift handover.",
            isCorrect: false,
            feedback: "NEGLIGENCE! Ignoring environmental safety alarms leads to toxic acid plume formation downwind, causing vegetation damage, acid rain, and regulatory revocation of the plant's consent to operate.",
            scorePenalty: 35,
            safetyIndexDelta: -30
          }
        ]
      }
    ],
    minigame: {
      type: "scrubber_tuning",
      title: "Flue Gas Scrubber & ESP Calibration Console",
      instruction: "Calibrate the three control parameters (ESP Voltage, Scrubber Alkaline Dosing, and Baghouse Pulse Frequency) to bring Stack Particulates < 50 mg/Nm³ and SO2 < 100 mg/Nm³.",
      targetPM: 50,
      targetSO2: 100,
      initialState: { espVoltageKV: 25, causticDosingLph: 40, pulseIntervalSec: 60 }
    }
  },
  {
    id: 3,
    moduleNumber: "Module 3",
    title: "Acoustic Zones & Industrial Sustainability Hub",
    subtitle: "Noise Control, Hazardous Waste Management & Environmental Auditing (ISO 14001 / EIA)",
    icon: "Volume2",
    badgeReward: "Eco-Acoustic Strategist",
    difficulty: "Intermediate",
    description: "Measure plant acoustic levels, mitigate compressor vibration, safely package hazardous waste manifests, and conduct internal ISO 14001 environmental sustainability audits.",
    sop: {
      overview: "Industrial activities generate acoustic noise and hazardous chemical waste that require engineering controls, lifecycle cradle-to-grave manifest tracking, and systematic auditing under ISO 14001 and Environmental Impact Assessment (EIA) frameworks.",
      keyStandards: [
        { code: "CPCB Ambient Noise Rules", name: "Noise Pollution (Regulation & Control) Rules 2000", limits: "Industrial Area: 75 dB(A) Leq (Day: 06:00-22:00) / 70 dB(A) Leq (Night: 22:00-06:00)" },
        { code: "OSHA 1910.95", name: "Occupational Noise Exposure Standard", limits: "Permissible Exposure Limit (PEL): 90 dB(A) 8-hr TWA (5 dB exchange rate); Action Level: 85 dB(A)" },
        { code: "ISO 14001:2015", name: "Environmental Management Systems (EMS)", limits: "Plan-Do-Check-Act (PDCA) framework for continuous environmental improvement" }
      ],
      corePrinciples: [
        "Acoustic Mathematics: Decibels are logarithmic. Total noise from two equal sources L1 = L2 is L_comb = L1 + 3 dB. Combined noise formula: L_comb = 10 * log10(sum(10^(Li/10))).",
        "Hierarchy of Noise Control: 1. Source (vibration isolation pads, acoustic balance) -> 2. Path (sound enclosures, absorptive baffles, silencers) -> 3. Receiver (PPE - earplugs, earmuffs with NRR rating).",
        "Hazardous Waste Rules 2016 (India): Manifest system (Form 10) tracks waste from generator to Treatment, Storage & Disposal Facility (TSDF). Secure landfill cells prevent groundwater contamination through double HDPE composite liners.",
        "Cleaner Technologies: Industrial symbiosis, solvent recovery distillation, zero liquid discharge (ZLD), and waste heat recovery.",
        "EIA Process (Notification 2006): Screening -> Scoping -> Baseline Environmental Study -> Impact Prediction -> Public Hearing -> Environmental Management Plan (EMP) -> Environmental Clearance."
      ],
      precautions: [
        "Areas exceeding 85 dB(A) must have prominent hearing protection warning signage; workers must wear certified ear defenders (NRR >= 25 dB).",
        "Never store incompatible hazardous wastes together (e.g., strong acids next to cyanides generates lethal HCN gas; oxidizers next to flammable solvents causes explosions).",
        "Always maintain spill kits (vermiculite, neutralizing soda ash, absorbent booms) within 15 meters of hazardous storage areas."
      ]
    },
    scenarios: [
      {
        id: "m3-s1",
        stage: "Reciprocating Compressor Acoustic Hazard",
        alertText: "NOISE DOSIMETRY ALERT: Two air compressors operate side-by-side in the utility plant room. Compressor A emits 88 dB(A) and Compressor B emits 88 dB(A) at the operator workstation. The operator works an 8-hour shift.",
        riskLevel: "HIGH",
        options: [
          {
            id: "opt-1",
            text: "Conclude that because neither compressor exceeds the 90 dB(A) individual limit, no action is necessary.",
            isCorrect: false,
            feedback: "DANGEROUS LOGARITHMIC ERROR! Decibels add logarithmically: 88 dB(A) + 88 dB(A) = 91 dB(A). Exposing an unprotected operator to 91 dB(A) over 8 hours exceeds OSHA PEL (dose > 115%) and causes permanent sensorineural hearing loss (NIHL).",
            scorePenalty: 25,
            safetyIndexDelta: -20
          },
          {
            id: "opt-2",
            text: "Install an acoustic enclosure with sound-absorbing perforated lining around both compressor units, mount compressors on elastomeric vibration isolators, and mandate dual hearing protection (earmuffs + plugs).",
            isCorrect: true,
            feedback: "COMPREHENSIVE ENGINEERING CONTROL! Acoustic enclosures attenuate noise along the transmission path by 15-20 dB(A), reducing ambient room noise well below the 85 dB(A) action level.",
            scoreAward: 30,
            safetyIndexDelta: 15
          }
        ]
      },
      {
        id: "m3-s2",
        stage: "Hazardous Solvent Storage Incident",
        alertText: "WASTE YARD INCIDENT: A forklift puncture causes a 200-liter steel drum of spent xylene solvent to rupture inside the hazardous waste yard. The liquid is flowing across the concrete apron towards a rainwater drain.",
        riskLevel: "CRITICAL",
        options: [
          {
            id: "opt-1",
            text: "Immediately deploy magnetic drain covers and polypropylene absorbent containment booms to block the stormwater drain, eliminate ignition sources, apply universal inert absorbent granules, and transfer waste to salvage drum.",
            isCorrect: true,
            feedback: "EXEMPLARY HAZMAT DRILL! Blocking drain ingress prevents toxic volatile hydrocarbons from entering local waterways or municipal sewers where vapor cloud explosions can occur.",
            scoreAward: 30,
            safetyIndexDelta: 15
          },
          {
            id: "opt-2",
            text: "Wash the spilled xylene down the rainwater drain with a high-pressure fire hose to clear the yard quickly.",
            isCorrect: false,
            feedback: "SEVERE ENVIRONMENTAL CRIME! Flushing flammable hydrocarbons into storm sewers violates the Hazardous Waste Management Rules, creates massive flash fire hazards, and poisons downstream municipal watersheds.",
            scorePenalty: 35,
            safetyIndexDelta: -30
          }
        ]
      }
    ],
    minigame: {
      type: "decibel_calculator",
      title: "Acoustic Summation & Exposure Calculator",
      instruction: "Calculate the combined decibel level of multiple plant machines and identify if hearing conservation controls are mandatory.",
      sources: [
        { name: "Centrifugal Pump P-101", db: 84 },
        { name: "Cooling Tower Fan", db: 84 },
        { name: "Steam Turbine Generator", db: 87 }
      ],
      correctCombinedDb: 90.2
    }
  },
  {
    id: 4,
    moduleNumber: "Module 4",
    title: "Plant Floor Incident Investigation & Legal Compliance",
    subtitle: "Safety Engineering, Reliability Basics & The Factories Act, 1948",
    icon: "ShieldAlert",
    badgeReward: "Statutory Safety Inspector",
    difficulty: "Advanced",
    description: "Investigate workplace incidents using Heinrich's Domino Theory, calculate safety system reliability, and verify statutory compliance under The Factories Act, 1948 and OSHA standards.",
    sop: {
      overview: "Safety engineering relies on statistical reliability principles and systematic accident causation models to prevent workplace injuries, while strictly adhering to statutory labor and safety laws.",
      keyStandards: [
        { code: "The Factories Act, 1948", name: "Indian Occupational Safety & Health Statute", limits: "Chapter III (Health), Chapter IV (Safety - Sec 21 to 41), Chapter IV-A (Hazardous Processes)" },
        { code: "Section 40B, Factories Act", name: "Safety Officers Mandate", limits: "Mandatory appointment of qualified Safety Officers in factories with >= 1,000 workers or hazardous operations" },
        { code: "OSHA 1910", name: "OSHA General Industry Safety Standards", limits: "1910.120 (HAZWOPER), 1910.147 (Control of Hazardous Energy - LOTO)" }
      ],
      corePrinciples: [
        "Accident Causation - Heinrich's Domino Theory: 5 sequential dominos: 1. Ancestry/Social Environment -> 2. Fault of Person -> 3. Unsafe Act or Unsafe Condition -> 4. Accident -> 5. Injury. Removing Domino #3 (Unsafe Act/Condition) prevents the chain from falling.",
        "Frank Bird's Loss Causation Model: Lack of Management Control -> Basic Causes (Personal/Job factors) -> Immediate Causes (Substandard acts/conditions) -> Incident -> Loss (People, Property, Process).",
        "Safety Mathematics - Reliability: Component reliability R(t) = exp(-λ * t), where λ is failure rate and MTBF = 1/λ.",
        "System Reliability Configurations: Series (Reliability drops: R_sys = R1 * R2 * ... * Rn); Parallel Redundancy (Reliability rises: R_sys = 1 - (1 - R1)*(1 - R2)).",
        "Key Statutory Sections of Factories Act 1948: Sec 21 (Fencing of machinery), Sec 22 (Work on or near machinery in motion), Sec 28 (Hoists and lifts), Sec 31 (Pressure plant), Sec 38 (Precautions in case of fire)."
      ],
      precautions: [
        "Never allow any worker to clean, lubricate, or adjust any part of a machine while in motion unless certified under Section 22 and wearing tight-fitting clothing.",
        "Lockout-Tagout (LOTO) is mandatory before opening any electrical switchgear, pneumatic actuator, or mechanical line.",
        "All accident investigation reports must be filed with the Chief Inspector of Factories within 48 hours for reportable injuries."
      ]
    },
    scenarios: [
      {
        id: "m4-s1",
        stage: "Domino Theory Incident Deconstruction",
        alertText: "ACCIDENT INVESTIGATION: A maintenance technician suffered severe lacerations when his loose sleeve was caught in an unguarded rotating transmission shaft of a granulator. The machine guard had been removed during the previous shift for maintenance and was not replaced.",
        riskLevel: "CRITICAL",
        options: [
          {
            id: "opt-1",
            text: "Classify the accident as 'worker carelessness' and issue a disciplinary warning to the injured worker.",
            isCorrect: false,
            feedback: "FAILED CAUSATION ANALYSIS! Blaming the victim ignores systemic root causes (Domino 1 & 2: Lack of supervisory inspection, failure to enforce Section 21 of Factories Act requiring secure machine fencing, and absent LOTO verification).",
            scorePenalty: 30,
            safetyIndexDelta: -25
          },
          {
            id: "opt-2",
            text: "Identify Domino #3 (Unsafe Condition: unguarded rotating shaft; Unsafe Act: loose clothing near moving shaft) and break the chain by installing fixed interlocked guards (Sec 21), establishing rigid pre-start guard verification, and enforcing PPE dress codes.",
            isCorrect: true,
            feedback: "MASTERFUL DOMINO ANALYSIS! Under Heinrich's principle, eliminating the third domino (Unsafe Act / Unsafe Condition) makes the accident physically impossible to occur regardless of preceding personal factors.",
            scoreAward: 30,
            safetyIndexDelta: 15
          }
        ]
      },
      {
        id: "m4-s2",
        stage: "Reliability & Safety Redundancy Math",
        alertText: "SAFETY INSTRUMENTED SYSTEM (SIS) DESIGN: An emergency reactor quench valve has a single-valve reliability of R = 0.90 (10% failure on demand). Target safety integrity demands system reliability of at least 99.0% (R_sys >= 0.99).",
        riskLevel: "HIGH",
        options: [
          {
            id: "opt-1",
            text: "Install two identical quench valves in parallel redundancy: R_sys = 1 - (1 - 0.90) * (1 - 0.90) = 1 - 0.01 = 0.99 (99.0%).",
            isCorrect: true,
            feedback: "MATHEMATICALLY SOUND! Parallel redundancy squares the unreliability (0.10 * 0.10 = 0.01), elevating system reliability from 90% to 99%, satisfying SIL requirements.",
            scoreAward: 25,
            safetyIndexDelta: 10
          },
          {
            id: "opt-2",
            text: "Install two quench valves in series: R_sys = 0.90 * 0.90 = 0.81 (81.0%).",
            isCorrect: false,
            feedback: "CATASTROPHIC DESIGN FLAW! Series configuration reduces overall reliability (81%), doubling the failure points needed to trigger the safety quench.",
            scorePenalty: 25,
            safetyIndexDelta: -20
          }
        ]
      }
    ],
    minigame: {
      type: "domino_builder",
      title: "Heinrich's Domino Causation Chain Sequencer",
      instruction: "Arrange Heinrich's 5 Dominos in precise sequence to demonstrate how loss occurs and which link to break.",
      correctOrder: [
        "1. Ancestry / Social Environment",
        "2. Fault of Person",
        "3. Unsafe Act & Unsafe Condition",
        "4. Accident / Incident",
        "5. Injury & Damage"
      ],
      availableItems: [
        "3. Unsafe Act & Unsafe Condition",
        "5. Injury & Damage",
        "1. Ancestry / Social Environment",
        "4. Accident / Incident",
        "2. Fault of Person"
      ]
    }
  },
  {
    id: 5,
    moduleNumber: "Module 5",
    title: "High-Hazard Reactor Bay & Advanced Risk Command",
    subtitle: "HAZOP, Fault Tree Analysis (FTA), FMEA, Ergonomics & Safety Costing",
    icon: "Flame",
    badgeReward: "Process Safety Commander",
    difficulty: "Advanced",
    description: "Command the chemical synthesis reactor. Conduct live HAZOP reviews using guide words, solve Fault Tree probability logic gates, select specialized PPE, and calculate direct vs indirect safety costs.",
    sop: {
      overview: "High-hazard chemical and manufacturing industries demand rigorous qualitative and quantitative process safety methodologies (HAZOP, FTA, FMEA, JHA) coupled with ergonomic workplace design and comprehensive safety economics.",
      keyStandards: [
        { code: "OSHA 1910.119", name: "Process Safety Management (PSM) of Highly Hazardous Chemicals", limits: "14 core elements including Process Hazard Analysis (PHA), Operating Procedures, Mechanical Integrity" },
        { code: "IEC 61882", name: "Hazard and Operability Studies (HAZOP Studies) - Application Guide", limits: "Standard guide words: NO, MORE, LESS, AS WELL AS, PART OF, REVERSE, OTHER THAN" }
      ],
      corePrinciples: [
        "HAZOP Methodology: Parameter (Flow, Temperature, Pressure, Level) + Guide Word (MORE, LESS, NONE, REVERSE) = Deviation -> Causes -> Consequences -> Safeguards -> Recommendations.",
        "Fault Tree Analysis (FTA): Deductive top-down risk analysis. Top event connects to basic events via logic gates: AND Gate (P = P1 * P2 - all inputs must occur); OR Gate (P = 1 - (1-P1)*(1-P2) - any input causes top event).",
        "FMEA: Failure Mode and Effects Analysis assesses Risk Priority Number (RPN) = Severity (S) * Occurrence (O) * Detection (D). Items with highest RPN receive urgent engineering modification.",
        "Job Hazard Analysis (JHA): Breaks down task into sequential steps, identifies hazards at each step, and specifies mandatory controls.",
        "Safety Costing (Iceberg Theory): Direct costs (insured: medical bills, compensation) represent 1 part, whereas Indirect/Hidden costs (uninsured: property damage, plant downtime, training replacements, lost contracts, legal defense) represent 4 to 10 parts."
      ],
      precautions: [
        "Never tamper with reactor rupture discs or safety relief valves (SRVs); ensure tell-tale pressure gauges between rupture disc and relief valve read zero pressure.",
        "Hot work permits (welding/cutting) in flammable zones require explosive lower explosive limit (LEL) testing (< 1% LEL before permit sign-off).",
        "For toxic chemical transfers, Level B or Level A encapsulating suits with positive-pressure Self-Contained Breathing Apparatus (SCBA) are required."
      ]
    },
    scenarios: [
      {
        id: "m5-s1",
        stage: "Live HAZOP Review - Exothermic Reactor Cooling System",
        alertText: "HAZOP STUDY ON REACTOR R-201: Parameter = FLOW, Guide Word = NO (Deviation: NO FLOW of cooling water to reactor jacket during exothermic polymerization). What are the consequences and required safeguards?",
        riskLevel: "CRITICAL",
        options: [
          {
            id: "opt-1",
            text: "Consequence: Reaction slows down. Safeguard: Wait for operator to notice at next hour log.",
            isCorrect: false,
            feedback: "FATAL MISCONCEPTION! An exothermic polymerization without cooling water causes thermal runaway, boiling solvents, exponential vapor generation, vessel rupture, and catastrophic explosion.",
            scorePenalty: 30,
            safetyIndexDelta: -25
          },
          {
            id: "opt-2",
            text: "Consequence: Thermal runaway, over-pressurization, and BLEVE. Safeguards: Dual redundant cooling pumps on emergency generator, high-temp emergency inhibitor short-stop quench, and calibrated rupture disc ducted to flare.",
            isCorrect: true,
            feedback: "COMPREHENSIVE HAZOP RIGOR! Identifying worst-case catastrophic consequences and specifying defense-in-depth engineering safeguards is the cornerstone of OSHA PSM and IEC 61882.",
            scoreAward: 30,
            safetyIndexDelta: 15
          }
        ]
      },
      {
        id: "m5-s2",
        stage: "Fault Tree Analysis (FTA) Probability Calculation",
        alertText: "FTA LOGIC GATE: The Top Event 'Toxic Gas Release from Scrubber Stack' occurs if: [Rupture Disc Burst] AND [Scrubber Neutralization Pump Fails]. Given: P(Rupture Disc Burst) = 0.04 and P(Pump Failure) = 0.05. Calculate the Top Event probability.",
        riskLevel: "HIGH",
        options: [
          {
            id: "opt-1",
            text: "Top Event P = 0.04 * 0.05 = 0.0020 (0.20% per year). Both independent failures must occur concurrently.",
            isCorrect: true,
            feedback: "CORRECT FTA LOGIC! For an AND gate, the probability is the product of independent input probabilities: P(Top) = P1 * P2. This demonstrates the power of independent protection layers (IPL).",
            scoreAward: 25,
            safetyIndexDelta: 10
          },
          {
            id: "opt-2",
            text: "Top Event P = 0.04 + 0.05 = 0.0900 (9.0% per year).",
            isCorrect: false,
            feedback: "INCORRECT! Adding probabilities applies to an OR gate (where either failure triggers the top event). For an AND gate, both events must coincide, which is much lower: P1 * P2 = 0.002.",
            scorePenalty: 20,
            safetyIndexDelta: -15
          }
        ]
      }
    ],
    minigame: {
      type: "hazop_matrix",
      title: "Interactive HAZOP Deviation Worksheet",
      instruction: "Match each Guide Word + Parameter combination with its primary consequence in chemical process operations.",
      pairs: [
        { guideWord: "MORE FLOW", parameter: "Reactor Feed", consequence: "Flooding, exothermic overload & downstream pump cavitation" },
        { guideWord: "LESS TEMPERATURE", parameter: "Jacket Coolant", consequence: "Delayed crystallization or freezing in transfer piping" },
        { guideWord: "REVERSE FLOW", parameter: "Check Valve", consequence: "Contamination of utility water header with toxic solvent" },
        { guideWord: "HIGH PRESSURE", parameter: "Distillation Column", consequence: "Relief valve lifting, gasket blowout & volatile emissions" }
      ]
    }
  },
  {
    id: 6,
    moduleNumber: "Module 6",
    title: "National Quality Ecosystem & BIS Certification Audit",
    subtitle: "Bureau of Indian Standards (BIS), Certification Schemes & Global Standard Alignment",
    icon: "Award",
    badgeReward: "Chief Quality & Safety Auditor",
    difficulty: "Comprehensive",
    description: "Lead the final plant accreditation audit. Verify Bureau of Indian Standards (BIS) conformity, detect counterfeit safety equipment, audit IS 14489 safety systems, and certify plant operations.",
    sop: {
      overview: "Standardization provides the quality infrastructure ensuring product reliability, environmental protection, and occupational safety. The Bureau of Indian Standards (BIS) serves as India's National Standards Body under the BIS Act, 2016.",
      keyStandards: [
        { code: "BIS Act, 2016", name: "National Standards Body of India Statute", limits: "Formulation of Indian Standards (IS), Conformity Assessment, Hallmarking, Compulsory Registration Scheme" },
        { code: "IS 14489:1998", name: "Code of Practice on Occupational Safety and Health Audit", limits: "Comprehensive statutory framework for safety auditing of industrial units" },
        { code: "IS 2925", name: "Specification for Industrial Safety Helmets", limits: "Shock absorption, penetration resistance, flammability, and dielectric testing" },
        { code: "IS 15298", name: "Safety Footwear Specification", limits: "200 Joules toe impact resistance, puncture-resistant midsoles, slip resistance" },
        { code: "ISO 45001 / IS 18001", name: "Occupational Health & Safety Management Systems", limits: "Hazard identification, worker participation, and risk mitigation across all processes" }
      ],
      corePrinciples: [
        "Quality Ecosystem: Standard Formulation -> Testing Laboratories -> Certification & Inspection -> Metrology -> Market Surveillance.",
        "BIS Product Certification Schemes: Scheme I (ISI Mark - mandatory for safety-critical products like cylinders, helmets, cables, cement); Scheme II (Compulsory Registration Scheme CRS for electronics); ECO Mark (environmentally friendly criteria).",
        "Verification of Authenticity: Legitimate ISI marks require: 1. Standard IS Number on top (e.g., IS 2925), 2. The official monogram ISI logo, 3. The 7-digit Certification/License Number (CM/L - XXXXXXX) at the bottom.",
        "Safety Audit as per IS 14489: Evaluates 20 distinct elements including Safety Policy, Safety Budget, Plant Modification Procedures, Work Permit System, Contractor Safety, and Emergency Preparedness.",
        "Harmonization with International Standards: ISO (International Organization for Standardization), IEC (Electrical), Codex Alimentarius (Food Safety), and ITU (Telecommunications)."
      ],
      precautions: [
        "Procuring or deploying PPE without authentic BIS certification (ISI mark with valid CM/L license) is illegal under Indian industrial safety regulations and exposes workers to fatal gear failures.",
        "During an IS 14489 safety audit, all non-conformances (NCs) must be categorized into Major or Minor and closed out within a time-bound Corrective and Preventive Action (CAPA) schedule."
      ]
    },
    scenarios: [
      {
        id: "m6-s1",
        stage: "Counterfeit Safety Gear Seizure",
        alertText: "PROCUREMENT AUDIT: A consignment of 200 industrial safety helmets arrived on site from a discount vendor. The helmets bear a stamped logo resembling the ISI mark, but omit the IS number and lack the 7-digit CM/L license number.",
        riskLevel: "CRITICAL",
        options: [
          {
            id: "opt-1",
            text: "Accept the helmets and distribute them to contract workers to avoid project delay.",
            isCorrect: false,
            feedback: "CRIMINAL NEGLIGENCE! Counterfeit helmets crack under minimal impact (< 20 Joules vs 100 Joules requirement under IS 2925). Using unverified PPE violates Section 41 of the Factories Act and endangers workers' lives.",
            scorePenalty: 35,
            safetyIndexDelta: -30
          },
          {
            id: "opt-2",
            text: "Reject and impound the consignment, query the BIS Care Verification Portal to confirm lack of license, and issue an immediate non-conformance report (NCR) to procurement.",
            isCorrect: true,
            feedback: "VIGILANT AUDITING! Under the BIS Act 2016, misuse of the ISI mark is a cognizable legal offense. Genuine PPE must display the IS standard (IS 2925) and valid 7-digit CM/L license code.",
            scoreAward: 30,
            safetyIndexDelta: 15
          }
        ]
      },
      {
        id: "m6-s2",
        stage: "Comprehensive IS 14489 Safety Audit Sign-Off",
        alertText: "FINAL ACCREDITATION AUDIT: The multi-disciplinary audit team completes the comprehensive plant evaluation across all 6 environmental and safety sectors. All major non-conformances from water, air, noise, and machinery guarding have been successfully resolved with verified CAPAs.",
        riskLevel: "LOW",
        options: [
          {
            id: "opt-1",
            text: "Approve and execute the final IS 14489 Safety & Environmental Audit Certificate, issuing the formal Industrial Safety Clearance for full-scale plant operation.",
            isCorrect: true,
            feedback: "OUTSTANDING EHS LEADERSHIP! You have systematically achieved full regulatory compliance with the Indian Factories Act 1948, CPCB Environmental Standards, and Bureau of Indian Standards (BIS) specifications.",
            scoreAward: 35,
            safetyIndexDelta: 15
          },
          {
            id: "opt-2",
            text: "Postpone the sign-off indefinitely due to fear of future unknown incidents.",
            isCorrect: false,
            feedback: "INDECISIVE! A completed audit with verified closure of all CAPAs and verified technical compliance requires formal certification to establish operational accountability.",
            scorePenalty: 15,
            safetyIndexDelta: -10
          }
        ]
      }
    ],
    minigame: {
      type: "standard_matcher",
      title: "BIS & National Standards Conformance Inspector",
      instruction: "Match each critical industrial domain with its governing Indian Standard (IS) code.",
      pairs: [
        { domain: "Occupational Safety & Health Audit", code: "IS 14489" },
        { domain: "Drinking Water Specifications", code: "IS 10500" },
        { domain: "Industrial Safety Helmets", code: "IS 2925" },
        { domain: "First-Aid Fire Extinguishers Selection", code: "IS 2190" },
        { domain: "Occupational Health & Safety Mgmt", code: "IS 18001 / ISO 45001" }
      ]
    }
  }
];

module.exports = levelsData;
