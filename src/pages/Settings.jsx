import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, BellOff, Trash2, Download, Info, Shield, Zap } from 'lucide-react';
import { Card, Button, Toggle } from '../components/ui/index';
import { Input } from '../components/ui/index';
import useAppStore from '../store/useAppStore';
import { requestNotificationPermission, scheduleRoutineNotifications } from '../utils/notifications';
import { COMEBACK_QUOTES } from '../utils/constants';
import toast from 'react-hot-toast';

const AVATARS = ['🎓', '🧑‍💻', '👨‍🎓', '🦾', '🚀', '⚡', '🔥', '💡', '🎯', '🏆'];

const Settings = () => {
  const { user, setUser, notificationsEnabled, setNotificationsEnabled, logout } = useAppStore();
  const [name, setName] = useState(user?.name || '');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || '🎓');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleSaveProfile = () => {
    setUser({ name: name || 'Student', avatar: selectedAvatar });
    toast.success('Profile updated!');
  };

  const handleNotificationToggle = async (enabled) => {
    if (enabled) {
      const result = await requestNotificationPermission();
      if (result === 'granted') {
        setNotificationsEnabled(true);
        scheduleRoutineNotifications();
        toast.success('Notifications enabled! You\'ll get daily reminders.');
      } else if (result === 'denied') {
        toast.error('Notifications blocked. Enable them in browser settings.');
      } else {
        toast('Please allow notifications in your browser.');
      }
    } else {
      setNotificationsEnabled(false);
      toast('Notifications disabled.');
    }
  };

  const handleClearData = () => {
    if (showClearConfirm) {
      localStorage.clear();
      indexedDB.deleteDatabase('comebackos');
      window.location.reload();
    } else {
      setShowClearConfirm(true);
      setTimeout(() => setShowClearConfirm(false), 5000);
    }
  };

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <div className="max-w-lg mx-auto py-4 space-y-4">
        <h1 className="text-xl font-bold font-display text-white">Settings</h1>

        {/* Profile */}
        <Card>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Profile</div>
          <Input label="Your Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="mb-3" />
          <div className="mb-3">
            <div className="text-xs font-medium text-white/60 uppercase tracking-wide mb-2">Choose Avatar</div>
            <div className="flex flex-wrap gap-2">
              {AVATARS.map((avatar) => (
                <button
                  key={avatar}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                    selectedAvatar === avatar ? 'bg-blue-500/20 border border-blue-500/40 scale-110' : 'bg-white/5 border border-white/5'
                  }`}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>
          <Button onClick={handleSaveProfile} fullWidth>Save Profile</Button>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Notifications</div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-white/80">Daily Reminders</div>
                <div className="text-xs text-white/40">Get notified for your routine & habits</div>
              </div>
              <Toggle checked={notificationsEnabled} onChange={handleNotificationToggle} />
            </div>
            {notificationsEnabled && (
              <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                <p className="text-xs text-green-400">✓ Notifications active. Install as PWA for background notifications.</p>
              </div>
            )}
          </div>
        </Card>

        {/* PWA Install */}
        <Card>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">Install App</div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <Download size={18} className="text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-white/80 mb-1">Install ComebackOS on Android</div>
              <p className="text-xs text-white/40 leading-relaxed mb-2">
                Open this app in Chrome → Tap the menu (⋮) → "Add to Home Screen" → Install. You'll get offline access and push notifications.
              </p>
              <div className="text-xs text-blue-400">Works on Android Chrome & Desktop Chrome</div>
            </div>
          </div>
        </Card>

        {/* App Info */}
        <Card>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">About</div>
          <div className="space-y-2">
            <div className="flex justify-between py-1">
              <span className="text-sm text-white/60">Version</span>
              <span className="text-sm text-white/40">1.0.0</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-sm text-white/60">Storage</span>
              <span className="text-sm text-white/40">Local (IndexedDB)</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-sm text-white/60">PWA</span>
              <span className="text-sm text-green-400">Enabled</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-sm text-white/60">Offline</span>
              <span className="text-sm text-green-400">Supported</span>
            </div>
          </div>
        </Card>

        {/* Daily quote preview */}
        <Card style={{ borderColor: 'rgba(168,85,247,0.2)' }}>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-2">Today's Reminder</div>
          <p className="text-sm text-white/60 italic">"{COMEBACK_QUOTES[new Date().getDate() % COMEBACK_QUOTES.length].text}"</p>
        </Card>

        {/* Danger Zone */}
        <Card>
          <div className="text-xs font-semibold text-red-400/60 uppercase tracking-wide mb-3">Danger Zone</div>
          <Button
            variant="danger"
            fullWidth
            onClick={handleClearData}
          >
            <Trash2 size={14} className="inline mr-2" />
            {showClearConfirm ? '⚠️ Tap again to confirm — ALL data will be lost!' : 'Clear All Data'}
          </Button>
        </Card>

        <div className="text-center py-2">
          <p className="text-xs text-white/20">ComebackOS — Built for the disciplined few.</p>
          <p className="text-xs text-white/15 mt-0.5">Your data stays on your device. Always.</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
