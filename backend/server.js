const express = require('express');
const cors = require('cors');
const path = require('path');

const levelRoutes = require('./routes/levelRoutes');
const progressRoutes = require('./routes/progressRoutes');
const certificateRoutes = require('./routes/certificateRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Comprehensive Industrial Safety & Environmental Reference Glossary
const glossaryData = [
  { term: "BOD (Biochemical Oxygen Demand)", category: "Water", definition: "Amount of dissolved oxygen needed by aerobic biological organisms to break down organic material present in a given water sample at 20°C over 5 days (BOD5). Standard: < 30 mg/L for inland surface discharge." },
  { term: "COD (Chemical Oxygen Demand)", category: "Water", definition: "Amount of oxygen consumed by chemical oxidation of both biodegradable and non-biodegradable organic matter in water using a strong chemical oxidant (potassium dichromate in acidic medium). Standard: < 250 mg/L." },
  { term: "IS 10500:2012", category: "Standards", definition: "Bureau of Indian Standards specification for Drinking Water quality parameters (pH 6.5-8.5, TDS < 500 mg/L, Total Hardness < 200 mg/L, zero coliforms)." },
  { term: "ESP (Electrostatic Precipitator)", category: "Air", definition: "Filtration device that removes fine particulate matter from flowing gas using the force of an induced electrostatic charge (high DC voltage 40-70 kV) with collection efficiency exceeding 99%." },
  { term: "Venturi Scrubber", category: "Air", definition: "High-energy wet scrubber where gas accelerates through a converging throat, atomizing scrub liquid into micro-droplets to capture both sub-micron particulates and acidic gases (SO2, HCl)." },
  { term: "Decibel A-weighting (dB(A))", category: "Noise", definition: "Filter curve that mimics human ear sensitivity to different sound frequencies. CPCB Industrial Limit: 75 dB(A) Day, 70 dB(A) Night. OSHA 8-hr Permissible Exposure Limit: 90 dB(A)." },
  { term: "ISO 14001:2015", category: "Sustainability", definition: "International standard for Environmental Management Systems (EMS) based on Plan-Do-Check-Act (PDCA) to manage environmental responsibilities systematically." },
  { term: "EIA (Environmental Impact Assessment)", category: "Sustainability", definition: "Statutory planning tool under the Environment Protection Act 1986 (EIA Notification 2006) to evaluate environmental consequences of proposed industrial projects prior to authorization." },
  { term: "Heinrich's Domino Theory", category: "Safety", definition: "Accident causation sequence: 1. Ancestry/Social Environment, 2. Fault of Person, 3. Unsafe Act/Condition, 4. Accident, 5. Injury. Intercepting Domino #3 breaks the chain." },
  { term: "The Factories Act, 1948", category: "Statutory", definition: "Comprehensive Indian labor statute regulating health, safety, welfare, working hours, and hazardous processes in factories. Key sections include Sec 21 (Fencing of machinery), Sec 40B (Safety Officers), Sec 41B (Disclosure of hazards)." },
  { term: "HAZOP (Hazard and Operability Study)", category: "Risk Analysis", definition: "Structured, systematic examination of process design using Guide Words (NO, MORE, LESS, REVERSE) applied to Parameters (Flow, Temp, Pressure) to discover deviations, causes, and safeguards." },
  { term: "FTA (Fault Tree Analysis)", category: "Risk Analysis", definition: "Top-down deductive failure analysis evaluating Boolean logic gates (AND gates: all inputs occur; OR gates: any input occurs) to calculate the quantitative probability of a catastrophic Top Event." },
  { term: "Bureau of Indian Standards (BIS)", category: "Standards", definition: "The National Standards Body of India established under the BIS Act, 2016, responsible for formulation of Indian Standards (IS), product certification (ISI Mark), hallmarking, and laboratory testing." },
  { term: "IS 14489:1998", category: "Standards", definition: "Indian Standard Code of Practice on Occupational Safety and Health Audit, outlining systematic verification of 20 elements of industrial plant safety." }
];

// Mount API routes
app.use('/api/levels', levelRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/certificate', certificateRoutes);

// Glossary API endpoint
app.get('/api/glossary', (req, res) => {
  res.json({ glossary: glossaryData });
});

// Root API Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'CH1400 Industrial Safety & Environmental Simulator Engine',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend static files if built
const distPath = path.join(__dirname, '../frontend/dist');
const fs = require('fs');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(distPath, 'index.html'));
    }
    next();
  });
}

app.listen(PORT, () => {
  console.log(`[CH1400 EHS Engine] Backend server active on http://localhost:${PORT}`);
});
