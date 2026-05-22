import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/index';
import useRoutineStore from '../store/useRoutineStore';
import useHabitStore from '../store/useHabitStore';
import useDSAStore from '../store/useDSAStore';
import usePomodoroStore from '../store/usePomodoroStore';
import { getLast7Days, formatShort, formatDate, subDays } from '../utils/dateUtils';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PieChart, Pie, Cell, Legend
} from 'recharts';

const CHART_TOOLTIP_STYLE = {
  contentStyle: { background: '#12121f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#8888aa' },
};

const Analytics = () => {
  const { tasks, loadTasks, isLoaded: routineLoaded } = useRoutineStore();
  const { habits, habitLogs, loadHabits, isLoaded: habitsLoaded } = useHabitStore();
  const { problems, loadProblems, getStats, getDailyGrowth, isLoaded: dsaLoaded } = useDSAStore();
  const { sessions, loadSessions, isLoaded: sessionsLoaded } = usePomodoroStore();

  useEffect(() => {
    if (!routineLoaded) loadTasks();
    if (!habitsLoaded) loadHabits();
    if (!dsaLoaded) loadProblems();
    if (!sessionsLoaded) loadSessions();
  }, []);

  // Weekly study hours (by category)
  const last7 = getLast7Days();
  const studyCats = ['dsa', 'dev', 'revision', 'aptitude', 'college'];
  const weeklyStudy = last7.map((day) => {
    const dateStr = formatDate(day);
    const dayTasks = tasks.filter((t) => (t.date === dateStr || t.repeat === 'daily') && t.completed && studyCats.includes(t.category));
    const hours = dayTasks.reduce((sum, t) => sum + (t.actualMinutes || t.estimatedMinutes || 0), 0) / 60;
    return { name: formatShort(day), hours: Math.round(hours * 10) / 10 };
  });

  // DSA growth last 14 days
  const dsaGrowth = getDailyGrowth(14).map((d) => ({ name: formatShort(new Date(d.date)), count: d.count }));

  // Habit completion over last 7 days
  const habitWeekly = last7.map((day) => {
    const dateStr = formatDate(day);
    const done = habitLogs.filter((l) => l.date === dateStr).length;
    const total = habits.length || 1;
    return { name: formatShort(day), rate: Math.round((done / total) * 100) };
  });

  // DSA difficulty pie
  const dsaStats = getStats();
  const pieDSA = [
    { name: 'Easy', value: dsaStats.easy, color: '#10b981' },
    { name: 'Medium', value: dsaStats.medium, color: '#eab308' },
    { name: 'Hard', value: dsaStats.hard, color: '#ef4444' },
  ].filter((d) => d.value > 0);

  // Focus sessions per day
  const focusWeekly = last7.map((day) => {
    const dateStr = formatDate(day);
    const count = sessions.filter((s) => s.date === dateStr).length;
    return { name: formatShort(day), sessions: count };
  });

  // Weekly consistency score (0-100)
  const consistencyScore = Math.round(
    (weeklyStudy.filter((d) => d.hours > 1).length / 7) * 100
  );

  const stagger = { animate: { transition: { staggerChildren: 0.08 } } };
  const slideUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-lg mx-auto py-4 space-y-4">
        <h1 className="text-xl font-bold font-display text-white">Analytics</h1>

        {/* Weekly Consistency */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-white/40 uppercase tracking-wide">Weekly Consistency</span>
              <span className="text-lg font-bold gradient-text">{consistencyScore}%</span>
            </div>
            <p className="text-xs text-white/30">Days with 1+ hours of study this week</p>
          </Card>
        </motion.div>

        {/* Weekly Study Hours */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">Study Hours (7 days)</div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={weeklyStudy} margin={{ top: 0, right: 0, bottom: 0, left: -25 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <Tooltip {...CHART_TOOLTIP_STYLE} itemStyle={{ color: '#4f8ef7' }} formatter={(v) => [`${v}h`, 'Study']} />
                <Bar dataKey="hours" fill="#4f8ef7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Habit Rate */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">Habit Completion Rate</div>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={habitWeekly} margin={{ top: 0, right: 0, bottom: 0, left: -25 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip {...CHART_TOOLTIP_STYLE} itemStyle={{ color: '#10b981' }} formatter={(v) => [`${v}%`, 'Rate']} />
                <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* DSA Growth */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">DSA Activity (14 days)</div>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={dsaGrowth} margin={{ top: 0, right: 0, bottom: 0, left: -25 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <Tooltip {...CHART_TOOLTIP_STYLE} itemStyle={{ color: '#eab308' }} formatter={(v) => [v, 'Problems']} />
                <Bar dataKey="count" fill="#eab308" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* DSA Difficulty Split + Focus Sessions */}
        <motion.div variants={slideUp} className="grid grid-cols-2 gap-3">
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">DSA Split</div>
            {pieDSA.length === 0 ? (
              <div className="text-center text-xs text-white/30 py-4">No data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height={100}>
                <PieChart>
                  <Pie data={pieDSA} cx="50%" cy="50%" innerRadius={25} outerRadius={45} dataKey="value" paddingAngle={3}>
                    {pieDSA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip {...CHART_TOOLTIP_STYLE} />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="flex justify-center gap-2 mt-1">
              {pieDSA.map((d) => (
                <div key={d.name} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-[10px] text-white/40">{d.name}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Focus Sessions</div>
            <ResponsiveContainer width="100%" height={100}>
              <BarChart data={focusWeekly} margin={{ top: 0, right: 0, bottom: 0, left: -25 }}>
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#555577' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#555577' }} axisLine={false} tickLine={false} />
                <Tooltip {...CHART_TOOLTIP_STYLE} itemStyle={{ color: '#a855f7' }} />
                <Bar dataKey="sessions" fill="#a855f7" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Summary Stats */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">All-Time Summary</div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'DSA Problems', value: dsaStats.total, color: 'text-blue-400' },
                { label: 'Focus Sessions', value: sessions.length, color: 'text-purple-400' },
                { label: 'Habits Logged', value: habitLogs.length, color: 'text-green-400' },
                { label: 'Tasks Done', value: tasks.filter((t) => t.completed).length, color: 'text-yellow-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="p-3 rounded-xl bg-white/3 border border-white/5">
                  <div className={`text-xl font-bold ${color}`}>{value}</div>
                  <div className="text-xs text-white/40">{label}</div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Analytics;
