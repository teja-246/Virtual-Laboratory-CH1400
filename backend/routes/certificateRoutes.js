const express = require('express');
const router = express.Router();
const storage = require('../data/storage');

// GET certificate details
router.get('/', (req, res) => {
  const userId = req.query.userId || 'student-default';
  const user = storage.getUser(userId);

  const isEligible = user.completedLevels && user.completedLevels.length >= 6;

  if (!isEligible) {
    return res.status(403).json({
      error: 'Incomplete curriculum',
      message: `You must complete all 6 modules to generate your certificate. Currently completed: ${user.completedLevels.length}/6.`,
      completedCount: user.completedLevels.length
    });
  }

  // Calculate grade
  let grade = 'B';
  let distinction = 'Certified Safety Specialist';
  if (user.totalScore >= 450 && user.safetyIndex >= 80) {
    grade = 'A+ (Honors)';
    distinction = 'Chief Industrial EHS Commander';
  } else if (user.totalScore >= 350 && user.safetyIndex >= 70) {
    grade = 'A';
    distinction = 'Senior Process Safety & Environmental Engineer';
  } else if (user.totalScore >= 250) {
    grade = 'B+';
    distinction = 'Industrial Safety & Environmental Auditor';
  }

  // Generate or retrieve persistent certificate code
  let certCode = user.certificateCode;
  let completedDate = user.completedAt;

  if (!certCode) {
    const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
    certCode = `CH1400-EHS-${new Date().getFullYear()}-${randomSuffix}`;
    completedDate = new Date().toISOString();

    storage.updateUser(userId, {
      certificateCode: certCode,
      completedAt: completedDate
    });
  }

  res.json({
    certificate: {
      studentName: user.name,
      courseCode: "CH1400",
      courseName: "Environment and Safety Engineering",
      credits: "3-0-0 / 3 Credits (Theory)",
      certificateCode: certCode,
      issuedOn: completedDate || new Date().toISOString(),
      grade,
      distinction,
      safetyIndex: user.safetyIndex,
      totalScore: user.totalScore,
      badgesEarned: user.badges,
      syllabusCovered: [
        "Module 1: Water Quality & Wastewater Treatment Trains (IS 10500 / CPCB Standards)",
        "Module 2: Air Pollution Monitoring & Emission Control (ESP / Wet Scrubbers)",
        "Module 3: Acoustic Engineering & Industrial Sustainability (ISO 14001 / EIA)",
        "Module 4: Safety Engineering, Reliability & The Factories Act, 1948",
        "Module 5: High-Hazard Industries, HAZOP, FTA, FMEA & Safety Economics",
        "Module 6: Bureau of Indian Standards (BIS) & National Quality Ecosystem"
      ],
      issuingAuthority: "Department of Chemical Engineering & Industrial Safety Board"
    }
  });
});

module.exports = router;
