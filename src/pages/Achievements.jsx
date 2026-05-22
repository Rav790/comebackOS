import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { Card } from '../components/ui/index';
import useAppStore from '../store/useAppStore';
import { ACHIEVEMENTS, getLevelInfo } from '../utils/constants';
import { ProgressBar } from '../components/ui/index';

const Achievements = () => {
  const { xp, unlockedAchievements } = useAppStore();
  const levelInfo = getLevelInfo(xp);

  const stagger = { animate: { transition: { staggerChildren: 0.05 } } };
  const slideUp = { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-lg mx-auto py-4 space-y-4">
        <h1 className="text-xl font-bold font-display text-white">Achievements</h1>

        {/* Level Card */}
        <motion.div variants={slideUp}>
          <Card style={{ background: `linear-gradient(135deg, ${levelInfo.current.color}15, rgba(255,255,255,0.02))`, borderColor: `${levelInfo.current.color}30` }}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                style={{ background: `${levelInfo.current.color}20` }}>
                🏆
              </div>
              <div className="flex-1">
                <div className="text-xs text-white/40 mb-0.5">Current Level</div>
                <div className="text-2xl font-bold font-display" style={{ color: levelInfo.current.color }}>
                  {levelInfo.current.name}
                </div>
                <div className="text-xs text-white/50 mb-2">{xp} XP total</div>
                {levelInfo.next && (
                  <>
                    <ProgressBar value={levelInfo.progress} color="orange" height={5} />
                    <div className="text-xs text-white/30 mt-1">{levelInfo.next.minXP - xp} XP to {levelInfo.next.name}</div>
                  </>
                )}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Level Roadmap */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Level Roadmap</div>
            <div className="space-y-2">
              {[
                { level: 1, name: 'Rookie', minXP: 0, color: '#8888aa' },
                { level: 2, name: 'Beginner', minXP: 500, color: '#10b981' },
                { level: 3, name: 'Consistent', minXP: 1500, color: '#06b6d4' },
                { level: 4, name: 'Focused', minXP: 3000, color: '#4f8ef7' },
                { level: 5, name: 'Disciplined', minXP: 5000, color: '#a855f7' },
                { level: 6, name: 'Elite', minXP: 8000, color: '#eab308' },
                { level: 7, name: 'Legend', minXP: 12000, color: '#f97316' },
              ].map((lvl) => {
                const achieved = xp >= lvl.minXP;
                return (
                  <div key={lvl.level} className={`flex items-center gap-3 p-2 rounded-xl ${achieved ? 'bg-white/5' : 'opacity-40'}`}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: achieved ? lvl.color : 'rgba(255,255,255,0.1)', color: achieved ? 'white' : '#555' }}>
                      {lvl.level}
                    </div>
                    <span className="text-sm font-medium flex-1" style={{ color: achieved ? lvl.color : '#555577' }}>{lvl.name}</span>
                    <span className="text-xs text-white/30">{lvl.minXP} XP</span>
                    {achieved && <span className="text-xs text-green-400">✓</span>}
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div variants={slideUp}>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">
            Badges ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </div>
          <div className="grid grid-cols-3 gap-3">
            {ACHIEVEMENTS.map((achievement) => {
              const unlocked = unlockedAchievements.includes(achievement.id);
              return (
                <motion.div
                  key={achievement.id}
                  whileTap={{ scale: 0.95 }}
                  className={`relative rounded-2xl p-3 text-center border transition-all ${
                    unlocked
                      ? 'border-yellow-500/30 bg-yellow-500/5'
                      : 'border-white/5 bg-white/2 opacity-50'
                  }`}
                >
                  {!unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/40 z-10">
                      <Lock size={16} className="text-white/30" />
                    </div>
                  )}
                  <div className={`text-3xl mb-1.5 ${!unlocked ? 'grayscale' : ''}`}>{achievement.emoji}</div>
                  <div className="text-[10px] font-semibold text-white/80 leading-tight">{achievement.name}</div>
                  <div className="text-[9px] text-white/30 mt-0.5">{achievement.xp} XP</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* How to Earn XP */}
        <motion.div variants={slideUp}>
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">How to Earn XP</div>
            <div className="space-y-2">
              {[
                { action: 'Complete a task', xp: '+25 XP', emoji: '✅' },
                { action: 'Toggle a habit', xp: '+20 XP', emoji: '💪' },
                { action: 'Complete Pomodoro session', xp: '+50 XP', emoji: '🍅' },
                { action: 'Solve Easy DSA', xp: '+30 XP', emoji: '💡' },
                { action: 'Solve Medium DSA', xp: '+60 XP', emoji: '💡' },
                { action: 'Solve Hard DSA', xp: '+100 XP', emoji: '💡' },
                { action: 'Write journal entry', xp: '+30 XP', emoji: '📝' },
              ].map(({ action, xp, emoji }) => (
                <div key={action} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{emoji}</span>
                    <span className="text-xs text-white/60">{action}</span>
                  </div>
                  <span className="text-xs font-bold text-orange-400">{xp}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Achievements;
