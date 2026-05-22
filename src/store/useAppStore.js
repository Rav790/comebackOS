import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getUserData, setUserData } from '../utils/db';
import { ACHIEVEMENTS, getLevelInfo } from '../utils/constants';
import { generateId } from '../utils/dateUtils';

const useAppStore = create(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isAuthenticated: false,
      isGuest: false,

      // App state
      isLoading: false,
      currentPage: 'dashboard',
      showFAB: true,

      // XP & Level
      xp: 0,
      unlockedAchievements: [],

      // Daily stats
      waterGlasses: 0,
      sleepHours: 7,
      screenTimeMinutes: 0,
      mood: null, // 1-5

      // Notifications
      notificationsEnabled: false,

      // Setup user
      setUser: (userData) => set({ user: userData, isAuthenticated: true, isGuest: false }),
      setGuest: () => set({ isGuest: true, isAuthenticated: true, user: { name: 'Guest', avatar: '👤' } }),
      logout: () => set({ user: null, isAuthenticated: false, isGuest: false }),

      // XP System
      addXP: (amount) => {
        const newXP = get().xp + amount;
        set({ xp: newXP });
        return getLevelInfo(newXP);
      },

      // Achievement unlock
      unlockAchievement: (achievementId) => {
        const current = get().unlockedAchievements;
        if (current.includes(achievementId)) return null;
        const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
        if (achievement) {
          set({ unlockedAchievements: [...current, achievementId] });
          get().addXP(achievement.xp);
          return achievement;
        }
        return null;
      },

      // Daily tracking
      setWaterGlasses: (count) => set({ waterGlasses: count }),
      setSleepHours: (hours) => set({ sleepHours: hours }),
      setScreenTime: (minutes) => set({ screenTimeMinutes: minutes }),
      setMood: (mood) => set({ mood }),

      // Notifications
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),

      // Navigation
      setCurrentPage: (page) => set({ currentPage: page }),
    }),
    {
      name: 'comebackos-app',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isGuest: state.isGuest,
        xp: state.xp,
        unlockedAchievements: state.unlockedAchievements,
        notificationsEnabled: state.notificationsEnabled,
      }),
    }
  )
);

export default useAppStore;
