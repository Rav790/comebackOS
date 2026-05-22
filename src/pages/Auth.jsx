import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { Button, Input } from '../components/ui/index';
import useAppStore from '../store/useAppStore';
import { COMEBACK_QUOTES } from '../utils/constants';

const AVATARS = ['🎓', '🧑‍💻', '👨‍🎓', '🦾', '🚀', '⚡', '🔥', '💡', '🎯', '🏆'];

const Auth = () => {
  const { setUser, setGuest, unlockAchievement } = useAppStore();
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🎓');
  const [step, setStep] = useState('welcome'); // welcome | setup
  const quote = COMEBACK_QUOTES[0];

  const handleStart = () => {
    if (!name.trim()) return;
    setUser({ name: name.trim(), avatar: selectedAvatar });
    unlockAchievement('comeback');
  };

  const handleGuest = () => {
    setGuest();
    unlockAchievement('comeback');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at top, #0f0f2a 0%, #0a0a0f 60%)' }}>

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #4f8ef7 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }} />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {step === 'welcome' ? (
          <>
            {/* Logo */}
            <motion.div className="text-center mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}>
              <div className="text-6xl mb-4">🚀</div>
              <h1 className="text-3xl font-bold font-display gradient-text mb-2">ComebackOS</h1>
              <p className="text-sm text-white/40 leading-relaxed">
                Your personal operating system for<br />
                <span className="text-white/60">discipline, focus & placement prep</span>
              </p>
            </motion.div>

            {/* Quote */}
            <motion.div
              className="glass rounded-2xl p-4 mb-6 text-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <p className="text-sm text-white/60 italic">"{quote.text}"</p>
            </motion.div>

            {/* Features */}
            <motion.div className="space-y-2 mb-8"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              {[
                { emoji: '📅', text: 'Daily routine & task management' },
                { emoji: '💡', text: 'DSA & development progress tracker' },
                { emoji: '🍅', text: 'Focus timer with deep work mode' },
                { emoji: '🔥', text: 'Habit streaks & heatmap' },
                { emoji: '📊', text: 'Analytics & consistency score' },
                { emoji: '🏆', text: 'XP levels & achievement badges' },
              ].map(({ emoji, text }) => (
                <div key={text} className="flex items-center gap-3 py-1">
                  <span className="text-base">{emoji}</span>
                  <span className="text-sm text-white/50">{text}</span>
                </div>
              ))}
            </motion.div>

            <Button fullWidth size="xl" onClick={() => setStep('setup')}>
              <Zap size={18} className="inline mr-2" />
              Start My Comeback
            </Button>
            <button onClick={handleGuest} className="w-full text-center text-sm text-white/30 hover:text-white/50 transition-colors mt-4 py-2">
              Continue as Guest
            </button>
          </>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="text-4xl mb-3">{selectedAvatar}</div>
              <h2 className="text-2xl font-bold font-display text-white mb-1">Who are you?</h2>
              <p className="text-sm text-white/40">Personalize your ComebackOS</p>
            </div>

            <div className="space-y-5">
              <Input
                label="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chirag"
              />

              <div>
                <div className="text-xs font-medium text-white/60 uppercase tracking-wide mb-2">Choose Your Avatar</div>
                <div className="grid grid-cols-5 gap-2">
                  {AVATARS.map((avatar) => (
                    <motion.button
                      key={avatar}
                      onClick={() => setSelectedAvatar(avatar)}
                      whileTap={{ scale: 0.85 }}
                      className={`h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${
                        selectedAvatar === avatar
                          ? 'bg-blue-500/20 border-2 border-blue-500/60 scale-105'
                          : 'bg-white/5 border border-white/5'
                      }`}
                    >
                      {avatar}
                    </motion.button>
                  ))}
                </div>
              </div>

              <Button fullWidth size="xl" onClick={handleStart} disabled={!name.trim()}>
                Launch ComebackOS 🚀
              </Button>
              <button onClick={() => setStep('welcome')} className="w-full text-center text-sm text-white/30 hover:text-white/50 transition-colors py-2">
                ← Back
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Auth;
