import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Trash2, ChevronDown, ChevronUp, Clock, Flag, Bell } from 'lucide-react';
import { Card, Button, Badge, EmptyState, ProgressBar } from '../components/ui/index';
import Modal from '../components/ui/Modal';
import { Input, Select, Textarea, Toggle } from '../components/ui/index';
import useRoutineStore from '../store/useRoutineStore';
import useAppStore from '../store/useAppStore';
import { CATEGORIES } from '../utils/constants';
import { formatDisplay } from '../utils/dateUtils';

const CATEGORY_OPTIONS = Object.entries(CATEGORIES).map(([value, { label, emoji }]) => ({
  value, label: `${emoji} ${label}`
}));
const PRIORITY_OPTIONS = [
  { value: 'low', label: '🟢 Low' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'high', label: '🔴 High' },
];
const REPEAT_OPTIONS = [
  { value: 'daily', label: '🔁 Daily' },
  { value: 'weekly', label: '📅 Weekly' },
  { value: 'none', label: '✖️ One-time' },
];

const TaskCard = ({ task, onToggle, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const cat = CATEGORIES[task.category] || CATEGORIES.dsa;
  const priorityColors = { low: '#10b981', medium: '#eab308', high: '#ef4444' };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={`rounded-2xl border transition-all duration-200 ${task.completed ? 'opacity-50 border-white/5' : 'border-white/8'}`}
      style={{ background: task.completed ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)' }}
    >
      <div className="flex items-center gap-3 p-3.5">
        {/* Checkbox */}
        <motion.button
          onClick={() => onToggle(task.id)}
          whileTap={{ scale: 0.85 }}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            task.completed
              ? 'border-transparent'
              : 'border-white/30 hover:border-blue-400'
          }`}
          style={{ background: task.completed ? cat.color : 'transparent' }}
        >
          {task.completed && <Check size={12} className="text-white" />}
        </motion.button>

        {/* Content */}
        <div className="flex-1 min-w-0" onClick={() => setExpanded((e) => !e)}>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${task.completed ? 'line-through text-white/40' : 'text-white/90'}`}>
              {task.title}
            </span>
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: priorityColors[task.priority] }} />
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px]">{cat.emoji}</span>
            <span className="text-[10px] text-white/40">{task.startTime}–{task.endTime}</span>
            <span className="text-[10px] text-white/30">·</span>
            <span className="text-[10px] text-white/40">{task.estimatedMinutes}m</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {task.repeat !== 'none' && (
            <span className="text-[10px] text-white/25">🔁</span>
          )}
          <button onClick={() => setExpanded((e) => !e)} className="p-1 text-white/30 hover:text-white/60">
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* Expanded notes */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 pt-0 border-t border-white/5">
              {task.notes && (
                <p className="text-xs text-white/50 mt-2 leading-relaxed">{task.notes}</p>
              )}
              <div className="flex justify-end mt-2">
                <button onClick={() => onDelete(task.id)} className="flex items-center gap-1 text-xs text-red-400/60 hover:text-red-400 transition-colors">
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Routine = () => {
  const { tasks, loadTasks, addTask, toggleTask, deleteTask, getTodayTasks, getCompletionRate, isLoaded } = useRoutineStore();
  const { addXP } = useAppStore();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: '', category: 'dsa', startTime: '09:00', endTime: '10:00',
    estimatedMinutes: 60, priority: 'medium', notes: '', repeat: 'daily', reminderEnabled: false,
  });

  useEffect(() => { if (!isLoaded) loadTasks(); }, []);

  const todayTasks = getTodayTasks();
  const completionRate = getCompletionRate();

  const handleAdd = async () => {
    if (!form.title.trim()) return;
    await addTask(form);
    setShowModal(false);
    setForm({ title: '', category: 'dsa', startTime: '09:00', endTime: '10:00', estimatedMinutes: 60, priority: 'medium', notes: '', repeat: 'daily', reminderEnabled: false });
  };

  const handleToggle = async (id) => {
    const completed = await toggleTask(id);
    if (completed) addXP(25);
  };

  const up = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <div className="max-w-lg mx-auto py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold font-display text-white">Daily Routine</h1>
            <p className="text-xs text-white/40">{formatDisplay(new Date())}</p>
          </div>
          <Button onClick={() => setShowModal(true)} size="sm">
            <Plus size={14} className="mr-1 inline" /> Add Task
          </Button>
        </div>

        {/* Progress */}
        <Card className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white/70">Today's Progress</span>
            <span className="text-sm font-bold gradient-text">{completionRate}%</span>
          </div>
          <ProgressBar value={completionRate} color="blue" height={8} />
          <div className="flex justify-between mt-2 text-xs text-white/40">
            <span>{todayTasks.filter((t) => t.completed).length} completed</span>
            <span>{todayTasks.filter((t) => !t.completed).length} remaining</span>
          </div>
        </Card>

        {/* Task List */}
        {!isLoaded ? (
          <div className="space-y-3">
            {[1,2,3].map(i => <div key={i} className="skeleton h-16 rounded-2xl" />)}
          </div>
        ) : todayTasks.length === 0 ? (
          <EmptyState
            emoji="📅"
            title="No tasks yet"
            description="Add your first routine task and start building consistency."
          />
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {todayTasks.map((task) => (
                <TaskCard key={task.id} task={task} onToggle={handleToggle} onDelete={deleteTask} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Task">
        <div className="space-y-3">
          <Input label="Task Name" value={form.title} onChange={up('title')} placeholder="e.g. DSA Practice" />
          <Select label="Category" value={form.category} onChange={up('category')} options={CATEGORY_OPTIONS} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Start Time" type="time" value={form.startTime} onChange={up('startTime')} />
            <Input label="End Time" type="time" value={form.endTime} onChange={up('endTime')} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select label="Priority" value={form.priority} onChange={up('priority')} options={PRIORITY_OPTIONS} />
            <Select label="Repeat" value={form.repeat} onChange={up('repeat')} options={REPEAT_OPTIONS} />
          </div>
          <Input label="Duration (minutes)" type="number" value={form.estimatedMinutes} onChange={up('estimatedMinutes')} />
          <Textarea label="Notes (optional)" value={form.notes} onChange={up('notes')} placeholder="Any additional notes..." rows={2} />
          <Toggle checked={form.reminderEnabled} onChange={(v) => setForm((f) => ({ ...f, reminderEnabled: v }))} label="Enable reminder notification" />
          <Button fullWidth onClick={handleAdd} size="lg">
            Add to Routine ✓
          </Button>
        </div>
      </Modal>

      {/* FAB */}
      <button className="fab" onClick={() => setShowModal(true)}>
        <Plus size={24} />
      </button>
    </div>
  );
};

export default Routine;
