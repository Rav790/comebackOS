import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ children, className = '', onClick, hover = false, gradient = false, style = {} }) => (
  <motion.div
    className={`glass rounded-2xl p-4 ${hover ? 'card-hover cursor-pointer' : ''} ${gradient ? 'gradient-border' : ''} ${className}`}
    style={style}
    onClick={onClick}
    whileTap={onClick ? { scale: 0.98 } : {}}
  >
    {children}
  </motion.div>
);

export const Button = ({
  children, onClick, variant = 'primary', size = 'md', className = '', disabled = false, type = 'button', fullWidth = false
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40',
    secondary: 'bg-white/5 border border-white/10 text-white/90 hover:bg-white/10',
    danger: 'bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30',
    success: 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30',
    ghost: 'text-white/60 hover:text-white hover:bg-white/5',
    neon: 'bg-blue-500/10 border border-blue-500/40 text-blue-400 hover:bg-blue-500/20 glow-blue',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg',
    md: 'px-4 py-2.5 text-sm rounded-xl',
    lg: 'px-6 py-3 text-base rounded-xl',
    xl: 'px-8 py-4 text-lg rounded-2xl',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      className={`font-semibold transition-all duration-200 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const Badge = ({ children, color = 'blue', className = '' }) => {
  const colors = {
    blue: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    yellow: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    red: 'bg-red-500/15 text-red-400 border-red-500/30',
    pink: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
    cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    orange: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    gray: 'bg-white/5 text-white/50 border-white/10',
  };
  return (
    <span className={`badge border ${colors[color] || colors.blue} ${className}`}>
      {children}
    </span>
  );
};

export const ProgressBar = ({ value = 0, max = 100, color = 'blue', height = 6, showLabel = false, className = '' }) => {
  const percent = Math.min(100, Math.round((value / max) * 100));
  const gradients = {
    blue: 'from-blue-500 to-purple-500',
    green: 'from-emerald-500 to-cyan-500',
    orange: 'from-orange-500 to-yellow-500',
    pink: 'from-pink-500 to-purple-500',
    cyan: 'from-cyan-500 to-blue-500',
  };
  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-xs text-white/50">{percent}%</span>
        </div>
      )}
      <div className="w-full bg-white/5 rounded-full overflow-hidden" style={{ height }}>
        <motion.div
          className={`h-full bg-gradient-to-r ${gradients[color] || gradients.blue} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export const Input = ({ label, value, onChange, placeholder, type = 'text', className = '' }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && <label className="text-xs font-medium text-white/60 uppercase tracking-wide">{label}</label>}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="input-dark"
    />
  </div>
);

export const Select = ({ label, value, onChange, options = [], className = '' }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && <label className="text-xs font-medium text-white/60 uppercase tracking-wide">{label}</label>}
    <select
      value={value}
      onChange={onChange}
      className="input-dark appearance-none"
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} style={{ background: '#12121f' }}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export const Textarea = ({ label, value, onChange, placeholder, rows = 4, className = '' }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && <label className="text-xs font-medium text-white/60 uppercase tracking-wide">{label}</label>}
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className="input-dark resize-none"
    />
  </div>
);

export const Toggle = ({ checked, onChange, label }) => (
  <label className="flex items-center gap-3 cursor-pointer">
    <div
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${checked ? 'bg-blue-500' : 'bg-white/10'}`}
      onClick={() => onChange(!checked)}
    >
      <motion.div
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
        animate={{ x: checked ? 22 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </div>
    {label && <span className="text-sm text-white/70">{label}</span>}
  </label>
);

export const SkeletonCard = ({ lines = 3, height = 100 }) => (
  <div className="glass rounded-2xl p-4" style={{ height }}>
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} className="skeleton mb-2" style={{ height: 16, width: `${80 - i * 15}%` }} />
    ))}
  </div>
);

export const EmptyState = ({ emoji = '🎯', title, description }) => (
  <motion.div
    className="flex flex-col items-center justify-center py-12 text-center"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <div className="text-5xl mb-4">{emoji}</div>
    <h3 className="text-lg font-semibold text-white/80 mb-1">{title}</h3>
    <p className="text-sm text-white/40 max-w-xs">{description}</p>
  </motion.div>
);

export const CircularProgress = ({ value = 0, size = 100, strokeWidth = 8, color = '#4f8ef7', label }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const percent = Math.min(100, Math.max(0, value));
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={strokeWidth} />
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius} fill="none"
            stroke={color} strokeWidth={strokeWidth}
            strokeLinecap="round" strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-white">{percent}%</span>
        </div>
      </div>
      {label && <span className="text-xs text-white/50">{label}</span>}
    </div>
  );
};
