import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { dbGetAll, dbPut } from '../utils/db';
import { generateId, todayStr } from '../utils/dateUtils';

const usePomodoroStore = create(
  persist(
    (set, get) => ({
      // Timer state
      mode: '25/5', // '25/5' | '45/10' | 'deep'
      phase: 'work', // 'work' | 'break'
      timeLeft: 25 * 60, // seconds
      isRunning: false,
      isFocusMode: false,
      sessionCount: 0, // completed sessions today
      currentTaskId: null,

      // Sessions log
      sessions: [],
      isLoaded: false,

      // Ambient sound
      ambientSound: null, // 'lofi' | 'rain' | 'whitenoise' | null

      // Mode configs
      modes: {
        '25/5': { work: 25 * 60, break: 5 * 60, label: '25/5 Classic' },
        '45/10': { work: 45 * 60, break: 10 * 60, label: '45/10 Extended' },
        'deep': { work: 90 * 60, break: 20 * 60, label: 'Deep Work 90/20' },
      },

      loadSessions: async () => {
        const sessions = await dbGetAll('pomodoroSessions');
        set({ sessions, isLoaded: true });
      },

      setMode: (mode) => {
        const { modes } = get();
        set({
          mode,
          phase: 'work',
          timeLeft: modes[mode].work,
          isRunning: false,
        });
      },

      setPhase: (phase) => {
        const { modes, mode } = get();
        set({ phase, timeLeft: modes[mode][phase] });
      },

      tick: () => {
        const { timeLeft, isRunning, phase, mode, modes } = get();
        if (!isRunning || timeLeft <= 0) return;

        if (timeLeft === 1) {
          // Phase complete
          if (phase === 'work') {
            get().completeWorkSession();
            set({ phase: 'break', timeLeft: modes[mode].break, isRunning: false });
          } else {
            set({ phase: 'work', timeLeft: modes[mode].work, isRunning: false });
          }
        } else {
          set({ timeLeft: timeLeft - 1 });
        }
      },

      start: () => set({ isRunning: true }),
      pause: () => set({ isRunning: false }),
      reset: () => {
        const { modes, mode } = get();
        set({ timeLeft: modes[mode].work, isRunning: false, phase: 'work' });
      },

      toggleFocusMode: () => set((state) => ({ isFocusMode: !state.isFocusMode })),

      setAmbientSound: (sound) => set({ ambientSound: sound }),
      setCurrentTask: (taskId) => set({ currentTaskId: taskId }),

      completeWorkSession: async () => {
        const { mode, currentTaskId } = get();
        const session = {
          id: generateId(),
          date: todayStr(),
          mode,
          duration: get().modes[mode].work,
          taskId: currentTaskId,
          completedAt: Date.now(),
        };
        await dbPut('pomodoroSessions', session);
        set((state) => ({
          sessions: [...state.sessions, session],
          sessionCount: state.sessionCount + 1,
        }));
        return session;
      },

      getTodaySessions: () => {
        const today = todayStr();
        return get().sessions.filter((s) => s.date === today);
      },

      getTotalFocusHoursToday: () => {
        const todaySessions = get().getTodaySessions();
        const totalSeconds = todaySessions.reduce((sum, s) => sum + s.duration, 0);
        return Math.round(totalSeconds / 3600 * 10) / 10;
      },
    }),
    {
      name: 'comebackos-pomodoro',
      partialize: (state) => ({
        mode: state.mode,
        sessionCount: state.sessionCount,
        ambientSound: state.ambientSound,
      }),
    }
  )
);

export default usePomodoroStore;
