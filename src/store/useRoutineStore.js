import { create } from 'zustand';
import { dbGetAll, dbPut, dbDelete } from '../utils/db';
import { generateId, todayStr, formatDate } from '../utils/dateUtils';

const useRoutineStore = create((set, get) => ({
  tasks: [],
  isLoaded: false,

  loadTasks: async () => {
    const allTasks = await dbGetAll('tasks');
    set({ tasks: allTasks, isLoaded: true });
  },

  addTask: async (taskData) => {
    const task = {
      id: generateId(),
      title: taskData.title || 'New Task',
      category: taskData.category || 'dsa',
      startTime: taskData.startTime || '09:00',
      endTime: taskData.endTime || '10:00',
      estimatedMinutes: taskData.estimatedMinutes || 60,
      actualMinutes: 0,
      priority: taskData.priority || 'medium', // low | medium | high
      notes: taskData.notes || '',
      repeat: taskData.repeat || 'daily', // daily | weekly | none
      completed: false,
      date: taskData.date || todayStr(),
      reminderEnabled: taskData.reminderEnabled || false,
      reminderTime: taskData.reminderTime || taskData.startTime || '09:00',
      createdAt: Date.now(),
    };
    await dbPut('tasks', task);
    set((state) => ({ tasks: [...state.tasks, task] }));
    return task;
  },

  updateTask: async (id, updates) => {
    const task = get().tasks.find((t) => t.id === id);
    if (!task) return;
    const updated = { ...task, ...updates };
    await dbPut('tasks', updated);
    set((state) => ({ tasks: state.tasks.map((t) => (t.id === id ? updated : t)) }));
  },

  toggleTask: async (id) => {
    const task = get().tasks.find((t) => t.id === id);
    if (!task) return;
    const updated = { ...task, completed: !task.completed, completedAt: !task.completed ? Date.now() : null };
    await dbPut('tasks', updated);
    set((state) => ({ tasks: state.tasks.map((t) => (t.id === id ? updated : t)) }));
    return updated.completed;
  },

  deleteTask: async (id) => {
    await dbDelete('tasks', id);
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }));
  },

  getTodayTasks: () => {
    const today = todayStr();
    return get().tasks.filter((t) => {
      if (t.date === today) return true;
      if (t.repeat === 'daily') return true;
      return false;
    }).sort((a, b) => {
      const [ah, am] = a.startTime.split(':').map(Number);
      const [bh, bm] = b.startTime.split(':').map(Number);
      return (ah * 60 + am) - (bh * 60 + bm);
    });
  },

  getCompletionRate: () => {
    const todayTasks = get().getTodayTasks();
    if (!todayTasks.length) return 0;
    const completed = todayTasks.filter((t) => t.completed).length;
    return Math.round((completed / todayTasks.length) * 100);
  },

  getStudyHoursToday: () => {
    const studyCategories = ['dsa', 'dev', 'revision', 'aptitude', 'college'];
    const todayTasks = get().getTodayTasks();
    const minutes = todayTasks
      .filter((t) => t.completed && studyCategories.includes(t.category))
      .reduce((sum, t) => sum + (t.actualMinutes || t.estimatedMinutes || 0), 0);
    return Math.round(minutes / 60 * 10) / 10;
  },
}));

export default useRoutineStore;
