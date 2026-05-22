import { create } from 'zustand';
import { dbGetAll, dbPut } from '../utils/db';
import { generateId, todayStr } from '../utils/dateUtils';

const useJournalStore = create((set, get) => ({
  entries: [],
  isLoaded: false,

  loadEntries: async () => {
    const entries = await dbGetAll('journalEntries');
    set({ entries, isLoaded: true });
  },

  saveEntry: async (data) => {
    const today = todayStr();
    const existing = get().entries.find((e) => e.date === today);

    const entry = {
      id: existing?.id || generateId(),
      date: today,
      mood: data.mood || existing?.mood || null,
      content: data.content ?? existing?.content ?? '',
      gratitude: data.gratitude ?? existing?.gratitude ?? ['', '', ''],
      tomorrowPlan: data.tomorrowPlan ?? existing?.tomorrowPlan ?? '',
      updatedAt: Date.now(),
    };

    await dbPut('journalEntries', entry);

    if (existing) {
      set((state) => ({ entries: state.entries.map((e) => (e.date === today ? entry : e)) }));
    } else {
      set((state) => ({ entries: [...state.entries, entry] }));
    }
    return entry;
  },

  getTodayEntry: () => {
    return get().entries.find((e) => e.date === todayStr()) || null;
  },

  getEntryCount: () => get().entries.length,
}));

export default useJournalStore;
