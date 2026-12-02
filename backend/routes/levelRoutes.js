const express = require('express');
const router = express.Router();
const levelsData = require('../data/levelsData');
const storage = require('../data/storage');

// GET all levels summary
router.get('/', (req, res) => {
  const userId = req.query.userId || 'student-default';
  const user = storage.getUser(userId);

  const summary = levelsData.map(lvl => ({
    id: lvl.id,
    moduleNumber: lvl.moduleNumber,
    title: lvl.title,
    subtitle: lvl.subtitle,
    icon: lvl.icon,
    badgeReward: lvl.badgeReward,
    difficulty: lvl.difficulty,
    description: lvl.description,
    isUnlocked: lvl.id <= user.unlockedLevel,
    isCompleted: user.completedLevels.includes(lvl.id)
  }));

  res.json({
    levels: summary,
    userState: {
      unlockedLevel: user.unlockedLevel,
      completedLevels: user.completedLevels,
      safetyIndex: user.safetyIndex,
      totalScore: user.totalScore,
      badges: user.badges
    }
  });
});

// GET details for a specific level
router.get('/:id', (req, res) => {
  const levelId = parseInt(req.params.id, 10);
  const userId = req.query.userId || 'student-default';
  const user = storage.getUser(userId);

  const level = levelsData.find(l => l.id === levelId);
  if (!level) {
    return res.status(404).json({ error: 'Level not found' });
  }

  // Security check: cannot access locked levels unless unlocked
  const isUnlocked = level.id <= user.unlockedLevel;

  res.json({
    ...level,
    isUnlocked,
    isCompleted: user.completedLevels.includes(level.id)
  });
});

// POST evaluate an action chosen in a scenario
router.post('/:id/evaluate', (req, res) => {
  const levelId = parseInt(req.params.id, 10);
  const { scenarioId, optionId, userId = 'student-default' } = req.body;

  const level = levelsData.find(l => l.id === levelId);
  if (!level) {
    return res.status(404).json({ error: 'Level not found' });
  }

  const scenario = level.scenarios.find(s => s.id === scenarioId);
  if (!scenario) {
    return res.status(404).json({ error: 'Scenario not found' });
  }

  const option = scenario.options.find(o => o.id === optionId);
  if (!option) {
    return res.status(404).json({ error: 'Option not found' });
  }

  const user = storage.getUser(userId);

  const scoreDelta = option.isCorrect ? (option.scoreAward || 25) : -(option.scorePenalty || 20);
  const safetyDelta = option.safetyIndexDelta || (option.isCorrect ? 10 : -15);

  const newScore = Math.max(0, user.totalScore + scoreDelta);
  const newSafetyIndex = Math.min(100, Math.max(0, user.safetyIndex + safetyDelta));

  const historyEntry = {
    timestamp: new Date().toISOString(),
    levelId,
    scenarioId,
    stage: scenario.stage,
    isCorrect: option.isCorrect,
    scoreDelta,
    safetyDelta
  };

  const updatedUser = storage.updateUser(userId, {
    totalScore: newScore,
    safetyIndex: newSafetyIndex,
    history: [...(user.history || []), historyEntry]
  });

  res.json({
    isCorrect: option.isCorrect,
    feedback: option.feedback,
    scoreDelta,
    safetyDelta,
    currentScore: updatedUser.totalScore,
    currentSafetyIndex: updatedUser.safetyIndex
  });
});

// POST complete level and unlock next
router.post('/:id/complete', (req, res) => {
  const levelId = parseInt(req.params.id, 10);
  const { userId = 'student-default', bonusScore = 0 } = req.body;

  const level = levelsData.find(l => l.id === levelId);
  if (!level) {
    return res.status(404).json({ error: 'Level not found' });
  }

  const user = storage.getUser(userId);

  const completedLevels = Array.from(new Set([...user.completedLevels, levelId]));
  const badges = Array.from(new Set([...user.badges, level.badgeReward]));
  const unlockedLevel = Math.max(user.unlockedLevel, Math.min(6, levelId + 1));
  const newScore = user.totalScore + (bonusScore > 0 ? bonusScore : 50);

  const updatedUser = storage.updateUser(userId, {
    completedLevels,
    badges,
    unlockedLevel,
    totalScore: newScore
  });

  res.json({
    success: true,
    message: `Level ${levelId} completed! Badge awarded: ${level.badgeReward}`,
    user: updatedUser,
    isCourseCompleted: completedLevels.length >= 6
  });
});

module.exports = router;
