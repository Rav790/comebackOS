import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ExternalLink, GitBranch, Trash2, Edit3, ChevronRight } from 'lucide-react';
import { Card, Button, Badge, EmptyState, ProgressBar } from '../components/ui/index';
import Modal from '../components/ui/Modal';
import { Input, Select, Textarea } from '../components/ui/index';
import useDevStore from '../store/useDevStore';

const STATUS_OPTIONS = [
  { value: 'planned', label: '📋 Planned' },
  { value: 'in-progress', label: '🚧 In Progress' },
  { value: 'completed', label: '✅ Completed' },
  { value: 'deployed', label: '🚀 Deployed' },
];

const STATUS_COLORS = {
  planned: 'gray', 'in-progress': 'blue', completed: 'green', deployed: 'purple'
};

const DevTracker = () => {
  const { projects, skills, loadProjects, addProject, updateProject, deleteProject, isLoaded } = useDevStore();
  const [activeTab, setActiveTab] = useState('skills');
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', status: 'in-progress', githubLink: '', deployLink: '', techStack: '', notes: '' });

  useEffect(() => { if (!isLoaded) loadProjects(); }, []);

  const handleAddProject = async () => {
    if (!form.name.trim()) return;
    await addProject({ ...form, techStack: form.techStack.split(',').map(s => s.trim()).filter(Boolean) });
    setShowProjectModal(false);
    setForm({ name: '', description: '', status: 'in-progress', githubLink: '', deployLink: '', techStack: '', notes: '' });
  };

  const up = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <div className="max-w-lg mx-auto py-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold font-display text-white">Dev Tracker</h1>
          {activeTab === 'projects' && (
            <Button onClick={() => setShowProjectModal(true)} size="sm">
              <Plus size={14} className="mr-1 inline" /> Project
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-white/5">
          {['skills', 'projects'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${activeTab === tab ? 'bg-purple-500/20 text-purple-400' : 'text-white/40'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'skills' && (
          <div className="space-y-3">
            {skills.map((skill) => (
              <Card key={skill.id}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{skill.emoji}</span>
                    <span className="text-sm font-semibold text-white/90">{skill.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold" style={{ color: skill.color }}>{skill.progress}%</span>
                    <div className="flex gap-1">
                      <button onClick={() => updateProject(skill.id, { progress: Math.max(0, skill.progress - 5) })}
                        className="w-5 h-5 rounded bg-white/5 text-xs text-white/50 hover:bg-white/10 flex items-center justify-center">−</button>
                      <button onClick={() => updateProject(skill.id, { progress: Math.min(100, skill.progress + 5) })}
                        className="w-5 h-5 rounded bg-white/5 text-xs text-white/50 hover:bg-white/10 flex items-center justify-center">+</button>
                    </div>
                  </div>
                </div>
                <ProgressBar value={skill.progress} color={skill.name === 'React' ? 'cyan' : skill.name === 'Node.js' ? 'green' : 'blue'} height={6} />
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'projects' && (
          <>
            {!isLoaded ? (
              <div className="space-y-3">{[1,2].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
            ) : projects.length === 0 ? (
              <EmptyState emoji="🚀" title="No projects yet" description="Add your first project and track your development journey!" />
            ) : (
              <div className="space-y-3">
                {projects.map((project) => (
                  <motion.div key={project.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <Card>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-sm font-semibold text-white/90">{project.name}</h3>
                          {project.description && (
                            <p className="text-xs text-white/40 mt-0.5 line-clamp-2">{project.description}</p>
                          )}
                        </div>
                        <Badge color={STATUS_COLORS[project.status]}>{project.status}</Badge>
                      </div>

                      {project.techStack?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {project.techStack.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-white/50 border border-white/8">{tech}</span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        {project.githubLink && (
                          <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-white/40 hover:text-white/70 transition-colors">
                            <GitBranch size={12} /> GitHub
                          </a>
                        )}
                        {project.deployLink && (
                          <a href={project.deployLink} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors">
                            <ExternalLink size={12} /> Live
                          </a>
                        )}
                        <button onClick={() => deleteProject(project.id)}
                          className="ml-auto flex items-center gap-1 text-xs text-red-400/40 hover:text-red-400 transition-colors">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <Modal isOpen={showProjectModal} onClose={() => setShowProjectModal(false)} title="Add Project">
        <div className="space-y-3">
          <Input label="Project Name" value={form.name} onChange={up('name')} placeholder="e.g. Portfolio Website" />
          <Textarea label="Description" value={form.description} onChange={up('description')} placeholder="What is this project about?" rows={2} />
          <Select label="Status" value={form.status} onChange={up('status')} options={STATUS_OPTIONS} />
          <Input label="Tech Stack (comma-separated)" value={form.techStack} onChange={up('techStack')} placeholder="React, Node.js, MongoDB" />
          <Input label="GitHub Link" value={form.githubLink} onChange={up('githubLink')} placeholder="https://github.com/..." />
          <Input label="Deploy Link" value={form.deployLink} onChange={up('deployLink')} placeholder="https://myapp.vercel.app" />
          <Button fullWidth onClick={handleAddProject} size="lg">Add Project 🚀</Button>
        </div>
      </Modal>
    </div>
  );
};

export default DevTracker;
