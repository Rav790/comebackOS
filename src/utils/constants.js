export const COMEBACK_QUOTES = [
  { text: "Your future self is watching. Make them proud.", author: "ComebackOS" },
  { text: "Small consistency beats motivation every single day.", author: "ComebackOS" },
  { text: "The comeback is always stronger than the setback.", author: "Unknown" },
  { text: "Don't wish for it. Work for it.", author: "Unknown" },
  { text: "One day or day one. You decide.", author: "Unknown" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Stop scrolling. Start building.", author: "ComebackOS" },
  { text: "You are one decision away from a completely different life.", author: "Unknown" },
  { text: "Your only competition is who you were yesterday.", author: "Unknown" },
  { text: "The pain of discipline is nothing compared to the pain of regret.", author: "Unknown" },
  { text: "Code it. Ship it. Repeat it.", author: "ComebackOS" },
  { text: "Every expert was once a beginner who didn't quit.", author: "Unknown" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
  { text: "Placement season is coming. Are you ready?", author: "ComebackOS" },
  { text: "Focus. Grind. Grow. Repeat.", author: "ComebackOS" },
  { text: "The best time to start was yesterday. The next best time is now.", author: "Unknown" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
  { text: "Complete today before sleeping.", author: "ComebackOS" },
  { text: "Your dream company is hiring. Are you practicing?", author: "ComebackOS" },
];

export const ANTI_PROCRASTINATION_MESSAGES = [
  "Are you sure? Your streak is at stake! 🔥",
  "Your future self will thank you for staying focused.",
  "Just 5 more minutes of focus. You've got this!",
  "The task won't complete itself. Back to work! 💪",
  "Stay in the zone. Distraction is the enemy of progress.",
  "You chose this session. See it through.",
];

export const getRandomQuote = () => {
  return COMEBACK_QUOTES[Math.floor(Math.random() * COMEBACK_QUOTES.length)];
};

export const getDailyQuote = () => {
  const dayOfYear = Math.floor((Date.now() / 86400000));
  return COMEBACK_QUOTES[dayOfYear % COMEBACK_QUOTES.length];
};

export const CATEGORIES = {
  dsa: { label: 'DSA', color: '#4f8ef7', bg: 'rgba(79,142,247,0.15)', emoji: '💡' },
  dev: { label: 'Development', color: '#a855f7', bg: 'rgba(168,85,247,0.15)', emoji: '⚡' },
  college: { label: 'College', color: '#06b6d4', bg: 'rgba(6,182,212,0.15)', emoji: '🎓' },
  exercise: { label: 'Exercise', color: '#10b981', bg: 'rgba(16,185,129,0.15)', emoji: '🏋️' },
  revision: { label: 'Revision', color: '#eab308', bg: 'rgba(234,179,8,0.15)', emoji: '📖' },
  aptitude: { label: 'Aptitude', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', emoji: '🧮' },
  sleep: { label: 'Sleep', color: '#818cf8', bg: 'rgba(99,102,241,0.15)', emoji: '🌙' },
  break: { label: 'Break', color: '#f97316', bg: 'rgba(249,115,22,0.15)', emoji: '☕' },
  meditation: { label: 'Meditation', color: '#ec4899', bg: 'rgba(236,72,153,0.15)', emoji: '🧘' },
};

export const DSA_TOPICS = [
  'Arrays', 'Strings', 'Hashing', 'Trees', 'Graphs',
  'Dynamic Programming', 'Stack & Queue', 'Binary Search', 'Linked Lists'
];

export const HABIT_PRESETS = [
  { id: 'no-instagram', name: 'No Instagram', emoji: '📵', category: 'detox' },
  { id: 'no-reels', name: 'No Reels', emoji: '🚫', category: 'detox' },
  { id: 'study-4h', name: 'Study 4+ Hours', emoji: '📚', category: 'study' },
  { id: 'sleep-before-12', name: 'Sleep Before 12 AM', emoji: '😴', category: 'health' },
  { id: 'drink-water', name: 'Drink 8 Glasses Water', emoji: '💧', category: 'health' },
  { id: 'exercise', name: 'Exercise / Gym', emoji: '🏃', category: 'health' },
  { id: 'wake-early', name: 'Wake Up Before 8 AM', emoji: '🌅', category: 'health' },
  { id: 'dsa-daily', name: 'Solve DSA Problem', emoji: '💡', category: 'study' },
  { id: 'read-book', name: 'Read for 20 mins', emoji: '📖', category: 'study' },
  { id: 'meditation', name: 'Meditate / Breathe', emoji: '🧘', category: 'health' },
];

export const ACHIEVEMENTS = [
  { id: 'first-task', name: 'First Step', description: 'Complete your first task', emoji: '🎯', xp: 50 },
  { id: 'streak-3', name: 'Hat Trick', description: '3-day streak', emoji: '🔥', xp: 100 },
  { id: 'streak-7', name: 'Week Warrior', description: '7-day streak', emoji: '⚡', xp: 250 },
  { id: 'streak-30', name: 'Iron Discipline', description: '30-day streak', emoji: '🏆', xp: 1000 },
  { id: 'dsa-10', name: 'Code Starter', description: 'Solve 10 DSA problems', emoji: '💡', xp: 150 },
  { id: 'dsa-50', name: 'Algorithm Master', description: 'Solve 50 DSA problems', emoji: '🧠', xp: 500 },
  { id: 'dsa-100', name: 'LeetCode Legend', description: 'Solve 100 DSA problems', emoji: '👑', xp: 1500 },
  { id: 'focus-10', name: 'Flow State', description: 'Complete 10 Pomodoro sessions', emoji: '🎯', xp: 200 },
  { id: 'habits-all', name: 'Perfect Day', description: 'Complete all habits in a day', emoji: '✨', xp: 300 },
  { id: 'journal-7', name: 'Reflective Mind', description: 'Journal for 7 days', emoji: '📝', xp: 200 },
  { id: 'comeback', name: 'The Comeback', description: 'You started your journey', emoji: '🚀', xp: 100 },
];

export const XP_LEVELS = [
  { level: 1, name: 'Rookie', minXP: 0, color: '#8888aa' },
  { level: 2, name: 'Beginner', minXP: 500, color: '#10b981' },
  { level: 3, name: 'Consistent', minXP: 1500, color: '#06b6d4' },
  { level: 4, name: 'Focused', minXP: 3000, color: '#4f8ef7' },
  { level: 5, name: 'Disciplined', minXP: 5000, color: '#a855f7' },
  { level: 6, name: 'Elite', minXP: 8000, color: '#eab308' },
  { level: 7, name: 'Legend', minXP: 12000, color: '#f97316' },
];

export const getLevelInfo = (xp) => {
  let current = XP_LEVELS[0];
  let next = XP_LEVELS[1];
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i].minXP) {
      current = XP_LEVELS[i];
      next = XP_LEVELS[i + 1] || null;
      break;
    }
  }
  const progress = next
    ? Math.round(((xp - current.minXP) / (next.minXP - current.minXP)) * 100)
    : 100;
  return { current, next, progress, xp };
};
