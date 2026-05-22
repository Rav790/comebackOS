import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ExternalLink, Flame, TrendingUp } from 'lucide-react';
import { Card, Button, Badge, EmptyState, ProgressBar, CircularProgress } from '../components/ui/index';
import Modal from '../components/ui/Modal';
import { Input, Select, Textarea, Toggle } from '../components/ui/index';
import useDSAStore from '../store/useDSAStore';
import useAppStore from '../store/useAppStore';
import { DSA_TOPICS } from '../utils/constants';
import { formatShort, subDays, formatDate } from '../utils/dateUtils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const TOPIC_OPTIONS = DSA_TOPICS.map((t) => ({ value: t, label: t }));
const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: '🟢 Easy' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'hard', label: '🔴 Hard' },
];

const DSATracker = () => {
  const { problems, loadProblems, addProblem, deleteProblem, getStats, getTopicStats, getStreak, getDailyGrowth, isLoaded } = useDSAStore();
  const { addXP, unlockAchievement } = useAppStore();
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('problems'); // problems | topics | charts
  const [filterTopic, setFilterTopic] = useState('All');
  const [filterDifficulty, setFilterDifficulty] = useState('All');
  const [form, setForm] = useState({
    title: '', difficulty: 'medium', topic: 'Arrays', link: '', notes: '', needsRevision: false,
  });

  useEffect(() => { if (!isLoaded) loadProblems(); }, []);

  const stats = getStats();
  const topicStats = getTopicStats();
  const streak = getStreak();
  const dailyGrowth = getDailyGrowth(14).map((d, i) => ({ name: formatShort(new Date(d.date)), count: d.count }));

  const filteredProblems = problems.filter((p) => {
    if (filterTopic !== 'All' && p.topic !== filterTopic) return false;
    if (filterDifficulty !== 'All' && p.difficulty !== filterDifficulty) return false;
    return true;
  }).sort((a, b) => b.createdAt - a.createdAt);

  const handleAdd = async () => {
    if (!form.title.trim()) return;
    const problem = await addProblem(form);
    // XP based on difficulty
    const xpMap = { easy: 30, medium: 60, hard: 100 };
    addXP(xpMap[form.difficulty]);
    // Check achievements
    if (stats.total + 1 === 10) unlockAchievement('dsa-10');
    if (stats.total + 1 === 50) unlockAchievement('dsa-50');
    if (stats.total + 1 === 100) unlockAchievement('dsa-100');
    setShowModal(false);
    setForm({ title: '', difficulty: 'medium', topic: 'Arrays', link: '', notes: '', needsRevision: false });
  };

  const up = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <div className="max-w-lg mx-auto py-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold font-display text-white">DSA Tracker</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Flame size={13} className="text-orange-400" />
              <span className="text-xs text-orange-400 font-semibold">{streak} day streak</span>
            </div>
          </div>
          <Button onClick={() => setShowModal(true)} size="sm">
            <Plus size={14} className="mr-1 inline" /> Add
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Total', value: stats.total, color: 'text-white' },
            { label: 'Easy', value: stats.easy, color: 'text-emerald-400' },
            { label: 'Medium', value: stats.medium, color: 'text-yellow-400' },
            { label: 'Hard', value: stats.hard, color: 'text-red-400' },
          ].map(({ label, value, color }) => (
            <Card key={label} className="text-center py-3">
              <div className={`text-xl font-bold ${color}`}>{value}</div>
              <div className="text-[10px] text-white/40 mt-0.5">{label}</div>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-white/5">
          {['problems', 'topics', 'charts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${activeTab === tab ? 'bg-blue-500/20 text-blue-400' : 'text-white/40'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'problems' && (
          <>
            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              <button onClick={() => setFilterDifficulty('All')}
                className={`px-3 py-1 rounded-full text-xs whitespace-nowrap border transition-all ${filterDifficulty === 'All' ? 'border-blue-500/40 text-blue-400 bg-blue-500/10' : 'border-white/10 text-white/40'}`}>
                All
              </button>
              {['easy', 'medium', 'hard'].map((d) => (
                <button key={d} onClick={() => setFilterDifficulty(d === filterDifficulty ? 'All' : d)}
                  className={`px-3 py-1 rounded-full text-xs whitespace-nowrap border transition-all capitalize ${filterDifficulty === d ? 'border-blue-500/40 text-blue-400 bg-blue-500/10' : 'border-white/10 text-white/40'}`}>
                  {d}
                </button>
              ))}
            </div>

            {!isLoaded ? (
              <div className="space-y-2">{[1,2,3].map(i => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
            ) : filteredProblems.length === 0 ? (
              <EmptyState emoji="💡" title="No problems yet" description="Start tracking your LeetCode progress!" />
            ) : (
              <div className="space-y-2">
                <AnimatePresence>
                  {filteredProblems.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="glass rounded-xl p-3.5 flex items-start gap-3"
                    >
                      <div className={`badge mt-0.5 flex-shrink-0 badge-${p.difficulty}`}>{p.difficulty}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white/90 truncate">{p.title}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-white/40">{p.topic}</span>
                          {p.needsRevision && <span className="text-xs text-yellow-400">⚠ Revise</span>}
                        </div>
                        {p.notes && <p className="text-xs text-white/30 mt-1 line-clamp-1">{p.notes}</p>}
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                            <ExternalLink size={12} className="text-blue-400" />
                          </a>
                        )}
                        <button onClick={() => deleteProblem(p.id)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/10 transition-colors">
                          <Trash2 size={12} className="text-white/30 hover:text-red-400" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}

        {activeTab === 'topics' && (
          <div className="space-y-3">
            {topicStats.map(({ topic, count }) => (
              <Card key={topic}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white/80">{topic}</span>
                  <span className="text-sm font-bold text-blue-400">{count}</span>
                </div>
                <ProgressBar value={count} max={Math.max(10, stats.total)} color="blue" height={5} />
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'charts' && (
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">14-Day Activity</div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={dailyGrowth} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#555577' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#8888aa' }}
                  itemStyle={{ color: '#4f8ef7' }}
                />
                <Bar dataKey="count" fill="#4f8ef7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>

      {/* Add Problem Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Log DSA Problem">
        <div className="space-y-3">
          <Input label="Problem Name" value={form.title} onChange={up('title')} placeholder="e.g. Two Sum" />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Difficulty" value={form.difficulty} onChange={up('difficulty')} options={DIFFICULTY_OPTIONS} />
            <Select label="Topic" value={form.topic} onChange={up('topic')} options={TOPIC_OPTIONS} />
          </div>
          <Input label="LeetCode Link" value={form.link} onChange={up('link')} placeholder="https://leetcode.com/..." />
          <Textarea label="Notes" value={form.notes} onChange={up('notes')} placeholder="Key observations..." rows={2} />
          <Toggle checked={form.needsRevision} onChange={(v) => setForm((f) => ({ ...f, needsRevision: v }))} label="Mark for revision" />
          <Button fullWidth onClick={handleAdd} size="lg">Log Problem 💡</Button>
        </div>
      </Modal>

      <button className="fab" onClick={() => setShowModal(true)}>
        <Plus size={24} />
      </button>
    </div>
  );
};

export default DSATracker;
