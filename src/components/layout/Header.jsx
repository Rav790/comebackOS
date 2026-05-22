import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, Trophy, ChevronLeft } from 'lucide-react';
import useAppStore from '../../store/useAppStore';
import { getLevelInfo } from '../../utils/constants';

const PAGE_TITLES = {
  '/': null, // Dashboard shows its own header
  '/routine': 'Daily Routine',
  '/pomodoro': 'Focus Timer',
  '/dsa': 'DSA Tracker',
  '/dev': 'Dev Tracker',
  '/habits': 'Habits',
  '/analytics': 'Analytics',
  '/journal': 'Journal',
  '/achievements': 'Achievements',
  '/settings': 'Settings',
};

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { xp, user } = useAppStore();
  const levelInfo = getLevelInfo(xp);
  const title = PAGE_TITLES[location.pathname];
  const isHome = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3"
      style={{ background: 'rgba(10, 10, 15, 0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="flex items-center justify-between max-w-lg mx-auto">
        {/* Left */}
        {isHome ? (
          <div className="flex flex-col">
            <span className="text-xs text-white/40 font-medium">Welcome back</span>
            <span className="text-sm font-bold text-white">{user?.name || 'Student'} {user?.avatar || '🎓'}</span>
          </div>
        ) : (
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-white/60 hover:text-white transition-colors">
            <ChevronLeft size={20} />
            <span className="text-sm font-medium">{title}</span>
          </button>
        )}

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* XP Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20">
            <span className="text-xs">⚡</span>
            <span className="text-xs font-bold text-orange-400">{xp} XP</span>
          </div>

          {/* Icons */}
          <button onClick={() => navigate('/achievements')} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors">
            <Trophy size={18} className="text-yellow-400/70" />
          </button>
          <button onClick={() => navigate('/settings')} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors">
            <Settings size={18} className="text-white/40" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
