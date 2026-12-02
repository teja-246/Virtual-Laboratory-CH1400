const fs = require('fs');
const path = require('path');

const STORAGE_FILE = path.join(__dirname, 'storage.json');

// Default initial state
const defaultData = {
  users: {
    "student-default": {
      id: "student-default",
      name: "Trainee Safety Engineer",
      safetyIndex: 85, // 0 to 100
      totalScore: 0,
      unlockedLevel: 1,
      completedLevels: [],
      badges: [],
      completedAt: null,
      certificateCode: null,
      history: []
    }
  }
};

function readStorage() {
  try {
    if (!fs.existsSync(STORAGE_FILE)) {
      fs.writeFileSync(STORAGE_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    const raw = fs.readFileSync(STORAGE_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading storage.json:', err);
    return defaultData;
  }
}

function writeStorage(data) {
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing storage.json:', err);
    return false;
  }
}

function getUser(userId = "student-default") {
  const store = readStorage();
  if (!store.users[userId]) {
    store.users[userId] = {
      id: userId,
      name: "Trainee Safety Engineer",
      safetyIndex: 85,
      totalScore: 0,
      unlockedLevel: 1,
      completedLevels: [],
      badges: [],
      completedAt: null,
      certificateCode: null,
      history: []
    };
    writeStorage(store);
  }
  return store.users[userId];
}

function updateUser(userId = "student-default", updates) {
  const store = readStorage();
  const current = getUser(userId);
  store.users[userId] = {
    ...current,
    ...updates,
    safetyIndex: Math.min(100, Math.max(0, updates.safetyIndex !== undefined ? updates.safetyIndex : current.safetyIndex))
  };
  writeStorage(store);
  return store.users[userId];
}

function resetUser(userId = "student-default", name = "Trainee Safety Engineer") {
  const store = readStorage();
  store.users[userId] = {
    id: userId,
    name: name,
    safetyIndex: 85,
    totalScore: 0,
    unlockedLevel: 1,
    completedLevels: [],
    badges: [],
    completedAt: null,
    certificateCode: null,
    history: []
  };
  writeStorage(store);
  return store.users[userId];
}

module.exports = {
  getUser,
  updateUser,
  resetUser,
  readStorage,
  writeStorage
};
