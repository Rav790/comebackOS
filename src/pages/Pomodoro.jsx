import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Maximize2, Minimize2, Volume2, VolumeX, Coffee, Zap, Brain, X } from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/index';
import usePomodoroStore from '../store/usePomodoroStore';
import useAppStore from '../store/useAppStore';
import { showNotification } from '../utils/notifications';
import { ANTI_PROCRASTINATION_MESSAGES } from '../utils/constants';
import { minutesToHours } from '../utils/dateUtils';

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

const AMBIENT_SOUNDS = [
  { id: 'lofi', label: 'Lo-Fi', emoji: '🎵', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 'rain', label: 'Rain', emoji: '🌧️', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 'white', label: 'White Noise', emoji: '🌊', url: null },
];

const Pomodoro = () => {
  const {
    mode, setMode, phase, timeLeft, isRunning, isFocusMode, sessionCount,
    modes, tick, start, pause, reset, toggleFocusMode, completeWorkSession,
    ambientSound, setAmbientSound, getTodaySessions, getTotalFocusHoursToday,
  } = usePomodoroStore();
  const { addXP } = useAppStore();
  const [showExitPrompt, setShowExitPrompt] = useState(false);
  const [showAmbient, setShowAmbient] = useState(false);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  // Tick timer
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => tick(), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, tick]);

  // Notify on phase complete
  useEffect(() => {
    if (!isRunning && timeLeft === modes[mode].work && phase === 'break') {
      showNotification('🍅 Focus Complete!', { body: 'Great work! Take your break now.' });
      addXP(50);
    }
    if (!isRunning && timeLeft === modes[mode].break && phase === 'work' && sessionCount > 0) {
      showNotification('⚡ Break Over!', { body: 'Time to focus again. You got this!' });
    }
  }, [phase, isRunning]);

  // Update tab title
  useEffect(() => {
    document.title = isRunning ? `${formatTime(timeLeft)} — ComebackOS` : 'ComebackOS';
    return () => { document.title = 'ComebackOS'; };
  }, [timeLeft, isRunning]);

  const handleFocusToggle = () => {
    if (isFocusMode && isRunning) {
      setShowExitPrompt(true);
    } else {
      toggleFocusMode();
    }
  };

  const totalSeconds = phase === 'work' ? modes[mode].work : modes[mode].break;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;
  const todaySessions = getTodaySessions();
  const focusHours = getTotalFocusHoursToday();

  const modeConfig = {
    '25/5': { icon: Coffee, color: '#4f8ef7', label: '25/5 Classic' },
    '45/10': { icon: Zap, color: '#a855f7', label: '45/10 Extended' },
    'deep': { icon: Brain, color: '#10b981', label: 'Deep Work' },
  };
  const currentMode = modeConfig[mode];

  return (
    <>
      {/* Focus Mode Overlay */}
      <AnimatePresence>
        {isFocusMode && (
          <motion.div
            className="fixed inset-0 z-50 focus-overlay flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Exit Button */}
            <button
              onClick={handleFocusToggle}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Minimize2 size={20} className="text-white/60" />
            </button>

            {/* Phase Badge */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mb-8"
            >
              <Badge color={phase === 'work' ? 'blue' : 'green'} className="text-sm px-4 py-1">
                {phase === 'work' ? '🎯 DEEP FOCUS' : '☕ BREAK TIME'}
              </Badge>
            </motion.div>

            {/* Giant Timer */}
            <div className="relative">
              <svg width="280" height="280">
                <circle cx="140" cy="140" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <motion.circle
                  cx="140" cy="140" r={radius} fill="none"
                  stroke={phase === 'work' ? currentMode.color : '#10b981'}
                  strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={circumference} strokeDashoffset={offset}
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '140px 140px' }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                  key={timeLeft}
                  className="text-6xl font-bold font-mono text-white"
                  animate={{ scale: [1.05, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  {formatTime(timeLeft)}
                </motion.span>
                <span className="text-sm text-white/40 mt-2">{currentMode.label}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6 mt-10">
              <button onClick={reset} className="p-3 rounded-full bg-white/10 hover:bg-white/15 transition-colors">
                <RotateCcw size={20} className="text-white/60" />
              </button>
              <motion.button
                onClick={isRunning ? pause : start}
                whileTap={{ scale: 0.92 }}
                className="w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl"
                style={{ background: `linear-gradient(135deg, ${currentMode.color}, ${phase === 'work' ? '#a855f7' : '#10b981'})` }}
              >
                {isRunning ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
              </motion.button>
              <button onClick={() => setShowAmbient(!showAmbient)} className="p-3 rounded-full bg-white/10 hover:bg-white/15 transition-colors">
                <Volume2 size={20} className="text-white/60" />
              </button>
            </div>

            {/* Motivational message */}
            <motion.p
              className="mt-8 text-sm text-white/40 text-center max-w-xs px-6"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {isRunning ? '"Stay locked in. The next break is earned."' : 'Press play to enter the zone.'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Focus Prompt */}
      <AnimatePresence>
        {showExitPrompt && (
          <motion.div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="glass rounded-2xl p-6 max-w-sm w-full text-center"
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
              <div className="text-4xl mb-3">⚠️</div>
              <h3 className="text-lg font-bold text-white mb-2">Exit Focus Mode?</h3>
              <p className="text-sm text-white/50 mb-4">
                {ANTI_PROCRASTINATION_MESSAGES[Math.floor(Math.random() * ANTI_PROCRASTINATION_MESSAGES.length)]}
              </p>
              <div className="flex gap-3">
                <Button variant="secondary" fullWidth onClick={() => setShowExitPrompt(false)}>Stay Focused</Button>
                <Button variant="danger" fullWidth onClick={() => { toggleFocusMode(); setShowExitPrompt(false); }}>Exit</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page */}
      <div className="pb-safe pt-16 px-4 min-h-screen">
        <div className="max-w-lg mx-auto py-4 space-y-4">
          <h1 className="text-xl font-bold font-display text-white">Focus Timer</h1>

          {/* Mode Selector */}
          <div className="flex gap-2">
            {Object.entries(modeConfig).map(([key, { icon: Icon, color, label }]) => (
              <button
                key={key}
                onClick={() => setMode(key)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all border ${
                  mode === key
                    ? 'border-transparent text-white'
                    : 'border-white/10 text-white/40 hover:border-white/20'
                }`}
                style={mode === key ? { background: `${color}20`, borderColor: `${color}40`, color } : {}}
              >
                <Icon size={14} className="inline mr-1" />
                {label}
              </button>
            ))}
          </div>

          {/* Timer Card */}
          <Card className="flex flex-col items-center py-8">
            {/* SVG Timer Ring */}
            <div className="relative mb-6">
              <svg width="220" height="220">
                <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <motion.circle
                  cx="110" cy="110" r={radius} fill="none"
                  stroke={phase === 'work' ? currentMode.color : '#10b981'}
                  strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={circumference} strokeDashoffset={offset}
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '110px 110px' }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold font-mono text-white">{formatTime(timeLeft)}</span>
                <span className="text-xs text-white/40 mt-1">{phase === 'work' ? 'FOCUS' : 'BREAK'}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-5">
              <button onClick={reset} className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <RotateCcw size={18} className="text-white/40" />
              </button>
              <motion.button
                onClick={isRunning ? pause : start}
                whileTap={{ scale: 0.92 }}
                className="w-16 h-16 rounded-full flex items-center justify-center text-white"
                style={{ background: `linear-gradient(135deg, ${currentMode.color}, #a855f7)`, boxShadow: `0 0 30px ${currentMode.color}50` }}
              >
                {isRunning ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
              </motion.button>
              <button onClick={handleFocusToggle} className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Maximize2 size={18} className="text-white/40" />
              </button>
            </div>
          </Card>

          {/* Today's Stats */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="text-center py-4">
              <div className="text-2xl font-bold text-purple-400">{todaySessions.length}</div>
              <div className="text-xs text-white/40 mt-1">Sessions Today</div>
            </Card>
            <Card className="text-center py-4">
              <div className="text-2xl font-bold text-blue-400">{focusHours}h</div>
              <div className="text-xs text-white/40 mt-1">Focus Time</div>
            </Card>
          </div>

          {/* Ambient Sounds */}
          <Card>
            <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Ambient Sound</div>
            <div className="flex gap-2">
              <button
                onClick={() => setAmbientSound(null)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${!ambientSound ? 'border-white/20 text-white bg-white/5' : 'border-white/5 text-white/30'}`}
              >
                <VolumeX size={12} className="inline mr-1" /> Off
              </button>
              {AMBIENT_SOUNDS.map(({ id, emoji, label }) => (
                <button
                  key={id}
                  onClick={() => setAmbientSound(ambientSound === id ? null : id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${ambientSound === id ? 'border-blue-500/40 text-blue-400 bg-blue-500/10' : 'border-white/5 text-white/30'}`}
                >
                  {emoji} {label}
                </button>
              ))}
            </div>
          </Card>

          {/* Session History */}
          {todaySessions.length > 0 && (
            <Card>
              <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Today's Sessions</div>
              <div className="space-y-2">
                {todaySessions.slice(-5).reverse().map((session, i) => (
                  <div key={session.id} className="flex items-center justify-between py-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-400" />
                      <span className="text-sm text-white/70">Session #{todaySessions.length - i}</span>
                    </div>
                    <span className="text-xs text-white/40">{minutesToHours(Math.round(session.duration / 60))}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
};

export default Pomodoro;
