import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Flame, Droplets, Moon, Monitor, Code2,
  BookOpen, Timer, ChevronRight, TrendingUp, Star, BarChart3
} from 'lucide-react';
import { Card, CircularProgress, ProgressBar, Badge, Button } from '../components/ui/index';
import useAppStore from '../store/useAppStore';
import useRoutineStore from '../store/useRoutineStore';
import useHabitStore from '../store/useHabitStore';
import useDSAStore from '../store/useDSAStore';
import usePomodoroStore from '../store/usePomodoroStore';
import { getDailyQuote, CATEGORIES, getLevelInfo } from '../utils/constants';
import { getGreeting, formatDisplay, minutesToHours } from '../utils/dateUtils';

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.07 } },
};
const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, xp, waterGlasses, setWaterGlasses, sleepHours, setSleepHours, screenTimeMinutes, setScreenTime, mood, setMood } = useAppStore();
  const { getTodayTasks, getCompletionRate, getStudyHoursToday, isLoaded: routineLoaded } = useRoutineStore();
  const { habits, getTodayCompletionRate, getHabitStreak, isLoaded: habitsLoaded } = useHabitStore();
  const { getStats, getStreak: getDSAStreak } = useDSAStore();
  const { getTodaySessions } = usePomodoroStore();
  const [quote] = useState(getDailyQuote());
  const levelInfo = getLevelInfo(xp);

  const todayTasks = getTodayTasks();
  const completionRate = getCompletionRate();
  const studyHours = getStudyHoursToday();
  const habitRate = getTodayCompletionRate();
  const dsaStats = getStats();
  const dsaStreak = getDSAStreak();
  const focusSessions = getTodaySessions().length;
  const pendingTasks = todayTasks.filter((t) => !t.completed).slice(0, 3);
  const upcomingTask = pendingTasks[0];

  const MOOD_EMOJIS = ['😵', '😕', '😐', '😊', '🔥'];

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-lg mx-auto space-y-4 py-4">

        {/* Hero Section */}
        <motion.div variants={slideUp}>
          <div className="relative overflow-hidden rounded-2xl p-5"
            style={{ background: 'linear-gradient(135deg, rgba(79,142,247,0.15) 0%, rgba(168,85,247,0.15) 100%)', border: '1px solid rgba(79,142,247,0.2)' }}>
            <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(ellipse at top right, #4f8ef7, transparent 60%)' }} />
            <div className="relative">
              <p className="text-sm text-white/50 mb-0.5">{getGreeting()}, {user?.name || 'Student'}! {user?.avatar || '🎓'}</p>
              <h1 className="text-2xl font-bold font-display gradient-text mb-3">Today's Mission</h1>
              <p className="text-sm text-white/60 italic leading-relaxed">"{quote.text}"</p>
              <p className="text-xs text-white/30 mt-1">— {quote.author}</p>
            </div>
            {/* Date */}
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-white/50">{formatDisplay(new Date())}</span>
              <div className="flex items-center gap-1.5">
                <Flame size={14} className="text-orange-400" />
                <span className="text-xs font-bold text-orange-400">{dsaStreak} day streak</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Daily Progress + Level */}
        <motion.div variants={slideUp} className="grid grid-cols-2 gap-3">
          <Card className="flex flex-col items-center py-4">
            <CircularProgress value={completionRate} size={90} color="#4f8ef7" label="Today's Tasks" />
          </Card>
          <Card className="flex flex-col justify-between p-4">
            <div>
              <div className="text-xs text-white/40 mb-1 uppercase tracking-wide">Level</div>
              <div className="text-xl font-bold font-display" style={{ color: levelInfo.current.color }}>
                {levelInfo.current.name}
              </div>
              <div className="text-xs text-white/40">{xp} / {levelInfo.next?.minXP || '∞'} XP</div>
            </div>
            <ProgressBar value={levelInfo.progress} color="orange" height={5} className="mt-2" />
            <div className="text-xs text-white/30 mt-1">{levelInfo.progress}% to {levelInfo.next?.name || 'Max'}</div>
          </Card>
        </motion.div>

        {/* Quick Stats Row */}
        <motion.div variants={slideUp} className="grid grid-cols-3 gap-2.5">
          <Card className="flex flex-col items-center py-3 px-2">
            <BookOpen size={18} className="text-blue-400 mb-1.5" />
            <div className="text-lg font-bold text-white">{studyHours}h</div>
            <div className="text-[10px] text-white/40 text-center">Study</div>
          </Card>
          <Card className="flex flex-col items-center py-3 px-2">
            <Timer size={18} className="text-purple-400 mb-1.5" />
            <div className="text-lg font-bold text-white">{focusSessions}</div>
            <div className="text-[10px] text-white/40 text-center">Sessions</div>
          </Card>
          <Card className="flex flex-col items-center py-3 px-2">
            <TrendingUp size={18} className="text-emerald-400 mb-1.5" />
            <div className="text-lg font-bold text-white">{habitRate}%</div>
            <div className="text-[10px] text-white/40 text-center">Habits</div>
          </Card>
        </motion.div>

        {/* Mood Check-in */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">How are you feeling?</div>
            <div className="flex justify-between">
              {MOOD_EMOJIS.map((emoji, i) => (
                <motion.button
                  key={i}
                  onClick={() => setMood(i + 1)}
                  whileTap={{ scale: 0.85 }}
                  className={`text-2xl p-2 rounded-xl transition-all ${mood === i + 1 ? 'bg-white/15 scale-110' : 'opacity-50 hover:opacity-80'}`}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* DSA + Habits Progress */}
        <motion.div variants={slideUp} className="grid grid-cols-2 gap-3">
          <Card hover onClick={() => navigate('/dsa')} className="cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Code2 size={16} className="text-blue-400" />
                <span className="text-xs font-semibold text-white/70">DSA</span>
              </div>
              <ChevronRight size={14} className="text-white/20" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{dsaStats.total}</div>
            <div className="text-xs text-white/40 mb-2">problems solved</div>
            <div className="flex gap-2 text-[10px]">
              <span className="text-emerald-400">{dsaStats.easy}E</span>
              <span className="text-yellow-400">{dsaStats.medium}M</span>
              <span className="text-red-400">{dsaStats.hard}H</span>
            </div>
          </Card>

          <Card hover onClick={() => navigate('/habits')} className="cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Flame size={16} className="text-orange-400" />
                <span className="text-xs font-semibold text-white/70">Habits</span>
              </div>
              <ChevronRight size={14} className="text-white/20" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{habits.filter((h) => {
              // Check if completed today — use habitRate as proxy
              return true;
            }).length}</div>
            <div className="text-xs text-white/40 mb-2">{habits.length} total habits</div>
            <ProgressBar value={habitRate} height={4} color="orange" />
          </Card>
        </motion.div>

        {/* Daily Tracking — Water, Sleep, Screen */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Daily Tracking</div>
            <div className="space-y-3">
              {/* Water */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Droplets size={14} className="text-cyan-400" />
                    <span className="text-sm text-white/70">Water</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                      className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-xs flex items-center justify-center hover:bg-white/10">−</button>
                    <span className="text-sm font-bold text-cyan-400 w-8 text-center">{waterGlasses}/8</span>
                    <button onClick={() => setWaterGlasses(Math.min(12, waterGlasses + 1))}
                      className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-xs flex items-center justify-center hover:bg-white/10">+</button>
                  </div>
                </div>
                <ProgressBar value={waterGlasses} max={8} color="cyan" height={4} />
              </div>

              {/* Sleep */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Moon size={14} className="text-indigo-400" />
                    <span className="text-sm text-white/70">Sleep</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setSleepHours(Math.max(0, sleepHours - 0.5))}
                      className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-xs flex items-center justify-center hover:bg-white/10">−</button>
                    <span className="text-sm font-bold text-indigo-400 w-12 text-center">{sleepHours}h</span>
                    <button onClick={() => setSleepHours(Math.min(12, sleepHours + 0.5))}
                      className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-xs flex items-center justify-center hover:bg-white/10">+</button>
                  </div>
                </div>
                <ProgressBar value={sleepHours} max={8} color="blue" height={4} />
              </div>

              {/* Screen Time */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Monitor size={14} className="text-orange-400" />
                    <span className="text-sm text-white/70">Screen Time</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setScreenTime(Math.max(0, screenTimeMinutes - 30))}
                      className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-xs flex items-center justify-center hover:bg-white/10">−</button>
                    <span className="text-sm font-bold text-orange-400 w-14 text-center">{minutesToHours(screenTimeMinutes)}</span>
                    <button onClick={() => setScreenTime(screenTimeMinutes + 30)}
                      className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-xs flex items-center justify-center hover:bg-white/10">+</button>
                  </div>
                </div>
                <ProgressBar value={Math.min(screenTimeMinutes, 240)} max={240} color="pink" height={4} />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Upcoming Task */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold text-white/40 uppercase tracking-wide">
                {pendingTasks.length > 0 ? 'Upcoming Tasks' : 'All Done Today! 🎉'}
              </div>
              <button onClick={() => navigate('/routine')} className="text-xs text-blue-400 hover:text-blue-300">See all</button>
            </div>
            {pendingTasks.length === 0 ? (
              <div className="text-center py-4">
                <div className="text-3xl mb-2">✨</div>
                <p className="text-sm text-white/50">You've completed all tasks for today!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/3 border border-white/5">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0`} style={{ backgroundColor: CATEGORIES[task.category]?.color || '#4f8ef7' }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white/90 truncate">{task.title}</div>
                      <div className="text-xs text-white/40">{task.startTime} · {CATEGORIES[task.category]?.label}</div>
                    </div>
                    <ChevronRight size={14} className="text-white/20" />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={slideUp}>
          <div className="text-xs font-semibold text-white/30 uppercase tracking-wide mb-2">Quick Access</div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { icon: Timer, label: 'Focus', to: '/pomodoro', color: 'text-purple-400', bg: 'bg-purple-500/10' },
              { icon: BookOpen, label: 'Journal', to: '/journal', color: 'text-pink-400', bg: 'bg-pink-500/10' },
              { icon: BarChart3, label: 'Analytics', to: '/analytics', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
              { icon: Star, label: 'Dev', to: '/dev', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
            ].map(({ icon: Icon, label, to, color, bg }) => (
              <motion.button key={to} onClick={() => navigate(to)} whileTap={{ scale: 0.93 }}
                className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl ${bg} border border-white/5`}>
                <Icon size={20} className={color} />
                <span className="text-[10px] text-white/50">{label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="h-4" />
      </motion.div>
    </div>
  );
};

export default Dashboard;
