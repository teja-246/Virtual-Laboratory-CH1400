# 🛡️ CH1400: Industrial Safety & Environmental Engineering — 2D Plant Visit Simulator

> **An Interactive 2D Top-Down Industrial Plant Simulation Game**  
> Accredited Course: **CH1400: Environment and Safety Engineering** `{ 3-0-0 / 3 Credits }`

---

## 🏭 Game Concept & Gameplay Overview

Step into the shoes of the **Chief EHS (Environmental, Health & Safety) Engineer** at the sprawling **Apex Chemical & Manufacturing Complex**!

Unlike multiple-choice quiz websites, this is a **true 2D top-down plant visit game**:
* You **control your character directly** using keyboard (**WASD / Arrow Keys**) or on-screen virtual D-Pad.
* You **walk across the entire factory floor** spanning 6 operational bays corresponding to the syllabus modules.
* An in-world **Mission Tracker and dynamic compass** guide you to active equipment, valves, panels, and hazard areas.
* When standing near industrial machinery, press **`[E]` or `[Space]`** to perform hands-on engineering actions (turning valves, adjusting potentiometers, applying LOTO padlocks, deploying absorbent booms, mounting guards, scanning BIS safety marks, etc.).
* Visual and physical plant status dynamically updates: murky acid streams turn clean blue, boiler smoke turns clean white, machine guards snap into place, and alarm sirens silence!
* Completing all missions earns you competency badges and the official **Course Completion Certificate**.

---

## 🗺️ The 6 Plant Sectors & Walkthrough Missions

| Sector / Bay | Course Module | Equipment Visited on Foot | Physical Action Performed |
| :--- | :--- | :--- | :--- |
| **Bay 1: Water Quality & ETP** | **Module 1**: Environmental & Water Pollution | • Influent Bar Screen (🚯)<br>• Equalization Tank (🧪)<br>• Coagulant Mixer (⚗️)<br>• Aeration Blower B-1 (💨)<br>• Final Discharge Gate (🌊) | • Pull rake lever to clear debris.<br>• Turn Lime Slurry valve to buffer pH from 3.1 to 7.2.<br>• Dial Alum coagulant to 45 mg/L.<br>• Boost aeration blower to restore DO to 2.1 mg/L.<br>• Take effluent sample & verify CPCB limits before opening discharge gate. |
| **Bay 2: Boiler House & Stacks** | **Module 2**: Air Pollution Monitoring & Control | • ESP High-Voltage T/R Panel (⚡)<br>• Venturi Scrubber Pump (🚿)<br>• Baghouse Pulse-Jet Manifold (🎛️)<br>• Boiler Stack CEMS (🏭) | • Calibrate corona voltage (48 kV) to arrest 160 sparks/min trip.<br>• Open NaOH caustic valve to neutralize SO2 (280 -> 42 mg/Nm³).<br>• Fire 6-bar pulse-jet reverse air cleaning to drop baghouse ΔP.<br>• Audit stack transmissometer (PM < 50 mg/Nm³). |
| **Bay 3: Compressor Bay & Sustainability** | **Module 3**: Noise Pollution & Waste Management | • Hearing PPE Locker (🎧)<br>• Sound Dosimetry Stand (📊)<br>• Acoustic Enclosure Rail (🧱)<br>• Hazmat Spill Depot (🧯)<br>• Leaking Solvent Drum (🛢️) | • Don NRR 28 ear defenders.<br>• Measure logarithmic sum of twin 88 dBA machines (91 dBA).<br>• Mount sound-attenuating mineral wool enclosure.<br>• Retrieve magnetic drain cover & polypropylene booms.<br>• Seal storm drain and contain spent xylene spill. |
| **Bay 4: Machinery Floor & Incidents** | **Module 4**: Safety Engineering & The Factories Act | • Machine Safety Depot (🛡️)<br>• Granulator Shaft (⚙️)<br>• MCC Electrical Panel (🔒)<br>• Emergency Quench Manifold (📐) | • Retrieve interlocked wire mesh guard.<br>• Bolt guard on rotating granulator drive shaft (§21 Factories Act).<br>• Pull breaker & attach Lockout-Tagout (LOTO) padlock (§22).<br>• Wire parallel redundant solenoid lines to achieve 99% safety reliability. |
| **Bay 5: High-Hazard Reactor Bay** | **Module 5**: Process Safety & HAZOP / FTA | • Polymerization Reactor R-201 (☢️)<br>• Auxiliary Cooling Pump (🔄)<br>• Inhibitor Quench Tank (🧪)<br>• Rupture Disc Header (⏱️) | • Inspect thermal runaway trend (+4°C/min temperature spike).<br>• Start backup cooling water pump P-201B.<br>• Inject free-radical inhibitor short-stop to halt runaway reaction.<br>• Verify tell-tale gauge reads 0.0 bar to guarantee rupture disc rating. |
| **Bay 6: BIS Quality & Standards Lab** | **Module 6**: Bureau of Indian Standards & IS 14489 | • Incoming PPE Consignment (📦)<br>• Switchgear Bracket (🧯)<br>• Chief Auditor Desk (📝) | • Scan helmet ISI marks; seize counterfeit box lacking 7-digit CM/L code.<br>• Replace dangerous water extinguisher with Class C CO2 unit (IS 2190).<br>• Sign off the final statutory IS 14489 Occupational Safety & Health Audit. |

---

## 🎮 Controls

| Action | Keyboard | Touch / Mobile |
| :--- | :--- | :--- |
| **Move Character** | `W`, `A`, `S`, `D` or `Arrow Keys` | Virtual D-Pad buttons |
| **Interact / Inspect / Operate** | `E` or `Spacebar` | `E` Button on D-Pad |
| **Toggle Mini-Map** | `M` Key | Mini-Map button in top bar |
| **Mute / Unmute Audio** | Click Volume icon | Volume icon in top bar |

---

## 🚀 How to Run the Application

### 1. Start the Express Backend
```powershell
npm run server
```
*Backend runs on `http://localhost:5000`*

### 2. Start the Vite React Frontend
```powershell
npm run client
```
*Frontend runs on `http://localhost:3000`*

Open **http://localhost:3000** in your browser. (Alternatively, since the frontend is built, running `npm start` serves the whole game on `http://localhost:5000`!)

---

## 🏗️ Architecture

```
industrial-safety/
├── backend/
│   ├── data/
│   │   ├── levelsData.js       # Syllabus content & statutory benchmarks
│   │   ├── storage.js          # Persistent JSON storage
│   │   └── storage.json        # User profiles, scores, certificates
│   ├── routes/
│   │   ├── levelRoutes.js      # Level metadata & completion
│   │   ├── progressRoutes.js   # Student progress & reset APIs
│   │   └── certificateRoutes.js# Formal verification & certificate generation
│   └── server.js               # Express server with CORS & static build serve
│
└── frontend/
    ├── src/
    │   ├── engine/
    │   │   ├── camera.js       # Smooth follow camera
    │   │   ├── mapData.js      # 80x60 tile map layout and zone definitions
    │   │   ├── player.js       # 2D character physics & 4-way walk animation
    │   │   ├── renderer.js     # Tile renderer & plant objects beacon renderer
    │   │   └── zoneDetector.js # Proximity and zone containment detection
    │   ├── game/
    │   │   ├── GameCanvas.jsx  # Primary 60fps 2D game loop & viewport
    │   │   ├── plantObjects.js # 24+ interactive plant machines, valves & consoles
    │   │   ├── missionsList.js # Sequential on-foot mission chain
    │   │   └── missionData.js  # SOP briefings & statutory precautions
    │   ├── ui/
    │   │   ├── HUD.jsx         # Live Plant Safety Index, Score & Badges
    │   │   ├── MissionTracker.jsx # On-screen objective beacon with compass
    │   │   ├── InteractionModal.jsx # Hands-on tool widgets (valves, LOTO, sliders)
    │   │   ├── MiniMap.jsx     # Plant map with player & target locator
    │   │   ├── SOPModal.jsx    # Precautionary guidelines & safety checklist
    │   │   ├── DPad.jsx        # Mobile virtual D-pad
    │   │   └── CertificateScreen.jsx # Printable Course Completion Certificate
    │   ├── audio/
    │   │   └── soundEffects.js # Web Audio API synthesizer (no external audio files)
    │   ├── App.jsx             # Main game state orchestrator
    │   └── index.css           # Industrial styling & scanline effects
    └── package.json
```
