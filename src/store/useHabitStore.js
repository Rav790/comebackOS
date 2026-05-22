import { create } from 'zustand';
import { dbGetAll, dbPut, dbDelete } from '../utils/db';
import { generateId, todayStr, formatDate, subDays } from '../utils/dateUtils';

const useHabitStore = create((set, get) => ({
  habits: [],
  habitLogs: [], // { id, habitId, date, completed }
  isLoaded: false,

  loadHabits: async () => {
    const [habits, logs] = await Promise.all([
      dbGetAll('habits'),
      dbGetAll('habitLogs'),
    ]);
    set({ habits, habitLogs: logs, isLoaded: true });
  },

  addHabit: async (habitData) => {
    const habit = {
      id: habitData.id || generateId(),
      name: habitData.name,
      emoji: habitData.emoji || '✅',
      category: habitData.category || 'general',
      createdAt: Date.now(),
      active: true,
    };
    await dbPut('habits', habit);
    set((state) => ({ habits: [...state.habits, habit] }));
    return habit;
  },

  deleteHabit: async (id) => {
    await dbDelete('habits', id);
    set((state) => ({ habits: state.habits.filter((h) => h.id !== id) }));
  },

  toggleHabitLog: async (habitId, date = todayStr()) => {
    const logs = get().habitLogs;
    const existing = logs.find((l) => l.habitId === habitId && l.date === date);

    if (existing) {
      await dbDelete('habitLogs', existing.id);
      set((state) => ({ habitLogs: state.habitLogs.filter((l) => l.id !== existing.id) }));
    } else {
      const log = { id: generateId(), habitId, date, completed: true, completedAt: Date.now() };
      await dbPut('habitLogs', log);
      set((state) => ({ habitLogs: [...state.habitLogs, log] }));
    }
  },

  isHabitCompletedOn: (habitId, date = todayStr()) => {
    return get().habitLogs.some((l) => l.habitId === habitId && l.date === date && l.completed);
  },

  getHabitStreak: (habitId) => {
    let streak = 0;
    let date = new Date();
    while (true) {
      const dateStr = formatDate(date);
      const done = get().habitLogs.some((l) => l.habitId === habitId && l.date === dateStr);
      if (!done) break;
      streak++;
      date = subDays(date, 1);
    }
    return streak;
  },

  getHabitSuccessRate: (habitId, days = 30) => {
    let completed = 0;
    for (let i = 0; i < days; i++) {
      const date = formatDate(subDays(new Date(), i));
      if (get().habitLogs.some((l) => l.habitId === habitId && l.date === date)) {
        completed++;
      }
    }
    return Math.round((completed / days) * 100);
  },

  getTodayCompletionRate: () => {
    const today = todayStr();
    const { habits, habitLogs } = get();
    if (!habits.length) return 0;
    const completed = habits.filter((h) =>
      habitLogs.some((l) => l.habitId === h.id && l.date === today)
    ).length;
    return Math.round((completed / habits.length) * 100);
  },

  getHeatmapData: (habitId, days = 84) => {
    return Array.from({ length: days }, (_, i) => {
      const date = formatDate(subDays(new Date(), days - 1 - i));
      const done = get().habitLogs.some((l) => l.habitId === habitId && l.date === date);
      return { date, value: done ? 1 : 0 };
    });
  },
}));

export default useHabitStore;
