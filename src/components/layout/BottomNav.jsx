import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Calendar, Timer, Code2, GitBranch,
  Heart, BarChart3, BookOpen, Trophy, Settings
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Home' },
  { to: '/routine', icon: Calendar, label: 'Routine' },
  { to: '/pomodoro', icon: Timer, label: 'Focus' },
  { to: '/dsa', icon: Code2, label: 'DSA' },
  { to: '/habits', icon: Heart, label: 'Habits' },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/5"
      style={{ background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(20px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink key={to} to={to} className="flex flex-col items-center gap-0.5 min-w-[52px] py-1 px-2">
              <div className="relative">
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-xl bg-blue-500/20"
                    style={{ margin: '-6px -8px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Icon
                  size={22}
                  className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-blue-400' : 'text-white/40'}`}
                />
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-200 ${isActive ? 'text-blue-400' : 'text-white/30'}`}>
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
