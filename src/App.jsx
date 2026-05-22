import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

// Layout
import BottomNav from './components/layout/BottomNav';
import Header from './components/layout/Header';

// Pages
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Routine from './pages/Routine';
import Pomodoro from './pages/Pomodoro';
import DSATracker from './pages/DSATracker';
import DevTracker from './pages/DevTracker';
import Habits from './pages/Habits';
import Analytics from './pages/Analytics';
import Journal from './pages/Journal';
import Achievements from './pages/Achievements';
import Settings from './pages/Settings';

// Stores
import useAppStore from './store/useAppStore';
import useRoutineStore from './store/useRoutineStore';
import useHabitStore from './store/useHabitStore';
import useDSAStore from './store/useDSAStore';
import usePomodoroStore from './store/usePomodoroStore';
import useJournalStore from './store/useJournalStore';
import useDevStore from './store/useDevStore';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, x: -10, transition: { duration: 0.15 } },
};

const PageWrapper = ({ children }) => (
  <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
    {children}
  </motion.div>
);

function App() {
  const { isAuthenticated } = useAppStore();
  const { loadTasks } = useRoutineStore();
  const { loadHabits } = useHabitStore();
  const { loadProblems } = useDSAStore();
  const { loadSessions } = usePomodoroStore();
  const { loadEntries } = useJournalStore();
  const { loadProjects } = useDevStore();

  // Seed initial data on app load
  useEffect(() => {
    if (isAuthenticated) {
      loadTasks();
      loadHabits();
      loadProblems();
      loadSessions();
      loadEntries();
      loadProjects();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <>
        <Auth />
        <Toaster
          position="top-center"
          toastOptions={{
            style: { background: '#1a1a2e', color: '#f0f0ff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 13 },
          }}
        />
      </>
    );
  }

  return (
    <div className="relative">
      <Header />

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/routine" element={<PageWrapper><Routine /></PageWrapper>} />
          <Route path="/pomodoro" element={<PageWrapper><Pomodoro /></PageWrapper>} />
          <Route path="/dsa" element={<PageWrapper><DSATracker /></PageWrapper>} />
          <Route path="/dev" element={<PageWrapper><DevTracker /></PageWrapper>} />
          <Route path="/habits" element={<PageWrapper><Habits /></PageWrapper>} />
          <Route path="/analytics" element={<PageWrapper><Analytics /></PageWrapper>} />
          <Route path="/journal" element={<PageWrapper><Journal /></PageWrapper>} />
          <Route path="/achievements" element={<PageWrapper><Achievements /></PageWrapper>} />
          <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      <BottomNav />

      <Toaster
        position="top-center"
        toastOptions={{
          style: { background: '#1a1a2e', color: '#f0f0ff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 13 },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
    </div>
  );
}

export default App;
