// IndexedDB utility wrapper using idb
import { openDB } from 'idb';

const DB_NAME = 'comebackos';
const DB_VERSION = 1;

let dbPromise = null;

export const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Routine tasks
        if (!db.objectStoreNames.contains('tasks')) {
          const taskStore = db.createObjectStore('tasks', { keyPath: 'id' });
          taskStore.createIndex('date', 'date');
          taskStore.createIndex('category', 'category');
        }
        // Habits
        if (!db.objectStoreNames.contains('habits')) {
          db.createObjectStore('habits', { keyPath: 'id' });
        }
        // Habit logs
        if (!db.objectStoreNames.contains('habitLogs')) {
          const hlStore = db.createObjectStore('habitLogs', { keyPath: 'id' });
          hlStore.createIndex('date', 'date');
          hlStore.createIndex('habitId', 'habitId');
        }
        // DSA problems
        if (!db.objectStoreNames.contains('dsaProblems')) {
          const dsaStore = db.createObjectStore('dsaProblems', { keyPath: 'id' });
          dsaStore.createIndex('topic', 'topic');
          dsaStore.createIndex('difficulty', 'difficulty');
        }
        // Pomodoro sessions
        if (!db.objectStoreNames.contains('pomodoroSessions')) {
          const psStore = db.createObjectStore('pomodoroSessions', { keyPath: 'id' });
          psStore.createIndex('date', 'date');
        }
        // Journal entries
        if (!db.objectStoreNames.contains('journalEntries')) {
          const jeStore = db.createObjectStore('journalEntries', { keyPath: 'id' });
          jeStore.createIndex('date', 'date');
        }
        // Dev tracker
        if (!db.objectStoreNames.contains('devProjects')) {
          db.createObjectStore('devProjects', { keyPath: 'id' });
        }
        // User data
        if (!db.objectStoreNames.contains('userData')) {
          db.createObjectStore('userData', { keyPath: 'key' });
        }
        // Achievements
        if (!db.objectStoreNames.contains('achievements')) {
          db.createObjectStore('achievements', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
};

// Generic CRUD helpers
export const dbGet = async (store, key) => {
  const db = await getDB();
  return db.get(store, key);
};

export const dbPut = async (store, value) => {
  const db = await getDB();
  return db.put(store, value);
};

export const dbDelete = async (store, key) => {
  const db = await getDB();
  return db.delete(store, key);
};

export const dbGetAll = async (store) => {
  const db = await getDB();
  return db.getAll(store);
};

export const dbGetAllByIndex = async (store, index, value) => {
  const db = await getDB();
  return db.getAllFromIndex(store, index, value);
};

export const dbClear = async (store) => {
  const db = await getDB();
  return db.clear(store);
};

// User data helpers
export const getUserData = async (key) => {
  const db = await getDB();
  const record = await db.get('userData', key);
  return record ? record.value : null;
};

export const setUserData = async (key, value) => {
  const db = await getDB();
  return db.put('userData', { key, value });
};
