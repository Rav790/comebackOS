import { create } from 'zustand';
import { dbGetAll, dbPut, dbDelete } from '../utils/db';
import { generateId } from '../utils/dateUtils';

const useDevStore = create((set, get) => ({
  projects: [],
  skills: [],
  isLoaded: false,

  loadProjects: async () => {
    const projects = await dbGetAll('devProjects');
    // Seed default skills if empty
    const skillProjects = projects.filter((p) => p.type === 'skill');
    const regularProjects = projects.filter((p) => p.type !== 'skill');

    if (skillProjects.length === 0) {
      const defaultSkills = [
        { id: 'skill-react', type: 'skill', name: 'React', progress: 40, emoji: '⚛️', notes: '', color: '#4f8ef7' },
        { id: 'skill-node', type: 'skill', name: 'Node.js', progress: 30, emoji: '🟢', notes: '', color: '#10b981' },
        { id: 'skill-git', type: 'skill', name: 'Git & GitHub', progress: 60, emoji: '🐙', notes: '', color: '#a855f7' },
        { id: 'skill-dsa', type: 'skill', name: 'DSA', progress: 35, emoji: '💡', notes: '', color: '#eab308' },
        { id: 'skill-system', type: 'skill', name: 'System Design', progress: 10, emoji: '🏗️', notes: '', color: '#f97316' },
        { id: 'skill-apis', type: 'skill', name: 'REST APIs', progress: 50, emoji: '🔌', notes: '', color: '#06b6d4' },
      ];
      for (const skill of defaultSkills) await dbPut('devProjects', skill);
      set({ projects: regularProjects, skills: defaultSkills, isLoaded: true });
    } else {
      set({ projects: regularProjects, skills: skillProjects, isLoaded: true });
    }
  },

  addProject: async (data) => {
    const project = {
      id: generateId(),
      type: 'project',
      name: data.name,
      description: data.description || '',
      status: data.status || 'in-progress', // planned | in-progress | completed | deployed
      githubLink: data.githubLink || '',
      deployLink: data.deployLink || '',
      techStack: data.techStack || [],
      milestones: data.milestones || [],
      notes: data.notes || '',
      createdAt: Date.now(),
    };
    await dbPut('devProjects', project);
    set((state) => ({ projects: [...state.projects, project] }));
    return project;
  },

  updateProject: async (id, updates) => {
    const item = [...get().projects, ...get().skills].find((p) => p.id === id);
    if (!item) return;
    const updated = { ...item, ...updates };
    await dbPut('devProjects', updated);
    if (item.type === 'skill') {
      set((state) => ({ skills: state.skills.map((s) => (s.id === id ? updated : s)) }));
    } else {
      set((state) => ({ projects: state.projects.map((p) => (p.id === id ? updated : p)) }));
    }
  },

  deleteProject: async (id) => {
    await dbDelete('devProjects', id);
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
      skills: state.skills.filter((s) => s.id !== id),
    }));
  },
}));

export default useDevStore;
