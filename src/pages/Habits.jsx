import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Flame, TrendingUp, Check } from 'lucide-react';
import { Card, Button, Badge, EmptyState, ProgressBar } from '../components/ui/index';
import Modal from '../components/ui/Modal';
import { Input } from '../components/ui/index';
import useHabitStore from '../store/useHabitStore';
import useAppStore from '../store/useAppStore';
import { HABIT_PRESETS } from '../utils/constants';
import { formatDate, subDays } from '../utils/dateUtils';

const MOOD_COLORS = ['#10b981', '#4f8ef7', '#a855f7', '#eab308', '#ef4444'];

const HeatmapCalendar = ({ habitId }) => {
  const { getHeatmapData } = useHabitStore();
  const data = getHeatmapData(habitId, 84);
  const weeks = [];
  for (let i = 0; i < 84; i += 7) weeks.push(data.slice(i, i + 7));

  return (
    <div className="flex gap-1">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {week.map((day, di) => (
            <div
              key={di}
              className="heatmap-cell w-3.5 h-3.5"
              style={{ background: day.value ? 'rgba(79,142,247,0.8)' : 'rgba(255,255,255,0.06)' }}
              title={day.date}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const HabitCard = ({ habit, isCompleted, onToggle, onDelete, streak, successRate }) => {
  const [showHeatmap, setShowHeatmap] = useState(false);

  return (
    <Card>
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <motion.button
          onClick={() => onToggle(habit.id)}
          whileTap={{ scale: 0.85 }}
          className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center text-xl transition-all flex-shrink-0 ${
            isCompleted ? 'border-transparent' : 'border-white/20 hover:border-green-400'
          }`}
          style={{ background: isCompleted ? 'linear-gradient(135deg, #10b981, #06b6d4)' : 'rgba(255,255,255,0.03)' }}
        >
          {isCompleted ? <Check size={18} className="text-white" /> : habit.emoji}
        </motion.button>

        {/* Info */}
        <div className="flex-1 min-w-0" onClick={() => setShowHeatmap(!showHeatmap)}>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-semibold ${isCompleted ? 'line-through text-white/40' : 'text-white/90'}`}>
              {habit.name}
            </span>
            {streak >= 3 && (
              <span className="text-xs text-orange-400 font-bold">🔥{streak}</span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <ProgressBar value={successRate} color="green" height={3} className="w-16" />
            <span className="text-[10px] text-white/40">{successRate}% success</span>
          </div>
        </div>

        <button onClick={() => onDelete(habit.id)} className="p-1.5 text-white/20 hover:text-red-400 transition-colors">
          <Trash2 size={13} />
        </button>
      </div>

      {/* Heatmap */}
      <AnimatePresence>
        {showHeatmap && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-white/5 overflow-x-auto">
              <div className="text-[10px] text-white/30 mb-2">Last 12 weeks</div>
              <HeatmapCalendar habitId={habit.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

const Habits = () => {
  const { habits, loadHabits, addHabit, deleteHabit, toggleHabitLog, isHabitCompletedOn, getHabitStreak, getHabitSuccessRate, getTodayCompletionRate, isLoaded } = useHabitStore();
  const { addXP, unlockAchievement } = useAppStore();
  const [showModal, setShowModal] = useState(false);
  const [showPresets, setShowPresets] = useState(true);
  const [customName, setCustomName] = useState('');
  const [customEmoji, setCustomEmoji] = useState('✅');

  useEffect(() => { if (!isLoaded) loadHabits(); }, []);

  const todayRate = getTodayCompletionRate();
  const completedCount = habits.filter((h) => isHabitCompletedOn(h.id)).length;

  const handleToggle = async (habitId) => {
    await toggleHabitLog(habitId);
    addXP(20);
    if (completedCount + 1 === habits.length) unlockAchievement('habits-all');
  };

  const handleAddPreset = async (preset) => {
    // Don't add if already exists
    if (habits.some((h) => h.id === preset.id)) return;
    await addHabit(preset);
  };

  const handleAddCustom = async () => {
    if (!customName.trim()) return;
    await addHabit({ name: customName, emoji: customEmoji });
    setCustomName('');
    setCustomEmoji('✅');
    setShowModal(false);
  };

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <div className="max-w-lg mx-auto py-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold font-display text-white">Habit Tracker</h1>
          <Button onClick={() => setShowModal(true)} size="sm">
            <Plus size={14} className="mr-1 inline" /> Add
          </Button>
        </div>

        {/* Progress Card */}
        <Card>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white/70">Today's Habits</span>
            <span className="text-sm font-bold gradient-text">{completedCount}/{habits.length}</span>
          </div>
          <ProgressBar value={todayRate} color="green" height={8} />
          {todayRate === 100 && habits.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-2">
              <span className="text-xs text-emerald-400">🎉 Perfect day! All habits done!</span>
            </motion.div>
          )}
        </Card>

        {/* Habits List */}
        {!isLoaded ? (
          <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton h-20 rounded-2xl" />)}</div>
        ) : habits.length === 0 ? (
          <EmptyState emoji="💪" title="No habits yet" description="Start building winning habits that compound over time." />
        ) : (
          <div className="space-y-2">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                isCompleted={isHabitCompletedOn(habit.id)}
                onToggle={handleToggle}
                onDelete={deleteHabit}
                streak={getHabitStreak(habit.id)}
                successRate={getHabitSuccessRate(habit.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Habit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Habit">
        <div className="space-y-4">
          {/* Presets */}
          <div>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-2">Quick Add Presets</div>
            <div className="grid grid-cols-2 gap-2">
              {HABIT_PRESETS.map((preset) => {
                const exists = habits.some((h) => h.id === preset.id);
                return (
                  <button
                    key={preset.id}
                    onClick={() => !exists && handleAddPreset(preset)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-left transition-all border text-xs ${
                      exists ? 'border-green-500/30 text-green-400 bg-green-500/5' : 'border-white/10 text-white/60 hover:border-blue-500/30 hover:text-blue-400 hover:bg-blue-500/5'
                    }`}
                  >
                    <span>{preset.emoji}</span>
                    <span className="truncate">{preset.name}</span>
                    {exists && <Check size={12} className="ml-auto flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom */}
          <div className="border-t border-white/5 pt-3">
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-2">Custom Habit</div>
            <div className="flex gap-2 mb-2">
              <input value={customEmoji} onChange={(e) => setCustomEmoji(e.target.value)} className="input-dark w-14 text-center text-xl" placeholder="✅" maxLength={2} />
              <input value={customName} onChange={(e) => setCustomName(e.target.value)} className="input-dark flex-1" placeholder="Habit name..." />
            </div>
            <Button fullWidth onClick={handleAddCustom} size="md">Add Custom Habit</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Habits;
