import { create } from 'zustand';
import { dbGetAll, dbPut, dbDelete } from '../utils/db';
import { generateId, todayStr, formatDate, subDays } from '../utils/dateUtils';
import { DSA_TOPICS } from '../utils/constants';

const useDSAStore = create((set, get) => ({
  problems: [],
  isLoaded: false,

  loadProblems: async () => {
    const problems = await dbGetAll('dsaProblems');
    set({ problems, isLoaded: true });
  },

  addProblem: async (data) => {
    const problem = {
      id: generateId(),
      title: data.title,
      difficulty: data.difficulty || 'medium', // easy | medium | hard
      topic: data.topic || 'Arrays',
      date: data.date || todayStr(),
      link: data.link || '',
      notes: data.notes || '',
      needsRevision: data.needsRevision || false,
      createdAt: Date.now(),
    };
    await dbPut('dsaProblems', problem);
    set((state) => ({ problems: [...state.problems, problem] }));
    return problem;
  },

  updateProblem: async (id, updates) => {
    const problem = get().problems.find((p) => p.id === id);
    if (!problem) return;
    const updated = { ...problem, ...updates };
    await dbPut('dsaProblems', updated);
    set((state) => ({ problems: state.problems.map((p) => (p.id === id ? updated : p)) }));
  },

  deleteProblem: async (id) => {
    await dbDelete('dsaProblems', id);
    set((state) => ({ problems: state.problems.filter((p) => p.id !== id) }));
  },

  getStats: () => {
    const { problems } = get();
    return {
      total: problems.length,
      easy: problems.filter((p) => p.difficulty === 'easy').length,
      medium: problems.filter((p) => p.difficulty === 'medium').length,
      hard: problems.filter((p) => p.difficulty === 'hard').length,
    };
  },

  getTopicStats: () => {
    const { problems } = get();
    return DSA_TOPICS.map((topic) => ({
      topic,
      count: problems.filter((p) => p.topic === topic).length,
    }));
  },

  getStreak: () => {
    let streak = 0;
    let date = new Date();
    while (true) {
      const dateStr = formatDate(date);
      const hasProblem = get().problems.some((p) => p.date === dateStr);
      if (!hasProblem) break;
      streak++;
      date = subDays(date, 1);
    }
    return streak;
  },

  getDailyGrowth: (days = 14) => {
    return Array.from({ length: days }, (_, i) => {
      const date = formatDate(subDays(new Date(), days - 1 - i));
      const count = get().problems.filter((p) => p.date === date).length;
      return { date, count };
    });
  },
}));

export default useDSAStore;
