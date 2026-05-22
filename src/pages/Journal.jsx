import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Smile, BookOpen, Sun } from 'lucide-react';
import { Card, Button } from '../components/ui/index';
import { Textarea } from '../components/ui/index';
import useJournalStore from '../store/useJournalStore';
import useAppStore from '../store/useAppStore';
import { getRandomQuote } from '../utils/constants';
import { formatDisplay } from '../utils/dateUtils';

const MOODS = ['😵', '😕', '😐', '😊', '🔥'];
const MOOD_LABELS = ['Terrible', 'Bad', 'Okay', 'Good', 'Amazing'];

const Journal = () => {
  const { loadEntries, saveEntry, getTodayEntry, isLoaded } = useJournalStore();
  const { addXP } = useAppStore();
  const [entry, setEntry] = useState({ mood: null, content: '', gratitude: ['', '', ''], tomorrowPlan: '' });
  const [saved, setSaved] = useState(false);
  const [quote] = useState(getRandomQuote());

  useEffect(() => {
    if (!isLoaded) loadEntries();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const today = getTodayEntry();
      if (today) {
        setEntry({
          mood: today.mood,
          content: today.content || '',
          gratitude: today.gratitude || ['', '', ''],
          tomorrowPlan: today.tomorrowPlan || '',
        });
      }
    }
  }, [isLoaded]);

  const handleSave = async () => {
    await saveEntry(entry);
    addXP(30);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateGratitude = (index, value) => {
    const updated = [...entry.gratitude];
    updated[index] = value;
    setEntry((e) => ({ ...e, gratitude: updated }));
  };

  return (
    <div className="pb-safe pt-16 px-4 min-h-screen">
      <div className="max-w-lg mx-auto py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-bold font-display text-white">Daily Journal</h1>
          <p className="text-xs text-white/40">{formatDisplay(new Date())}</p>
        </div>

        {/* Motivational Quote */}
        <Card style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.08), rgba(79,142,247,0.08))', borderColor: 'rgba(168,85,247,0.15)' }}>
          <div className="text-sm text-white/70 italic leading-relaxed">"{quote.text}"</div>
          <div className="text-xs text-white/30 mt-1">— {quote.author}</div>
        </Card>

        {/* Mood Check */}
        <Card>
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">How was your day?</div>
          <div className="flex justify-between mb-2">
            {MOODS.map((emoji, i) => (
              <motion.button
                key={i}
                onClick={() => setEntry((e) => ({ ...e, mood: i + 1 }))}
                whileTap={{ scale: 0.85 }}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                  entry.mood === i + 1 ? 'bg-white/15 scale-110' : 'opacity-50 hover:opacity-80'
                }`}
              >
                <span className="text-2xl">{emoji}</span>
                <span className="text-[9px] text-white/40">{MOOD_LABELS[i]}</span>
              </motion.button>
            ))}
          </div>
        </Card>

        {/* Journal Entry */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={14} className="text-blue-400" />
            <span className="text-xs font-semibold text-white/40 uppercase tracking-wide">Today's Reflection</span>
          </div>
          <textarea
            value={entry.content}
            onChange={(e) => setEntry((prev) => ({ ...prev, content: e.target.value }))}
            placeholder="What did you accomplish today? What challenges did you face? What did you learn?

Write freely — this is your private space..."
            rows={6}
            className="input-dark resize-none"
          />
        </Card>

        {/* Gratitude */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">🙏</span>
            <span className="text-xs font-semibold text-white/40 uppercase tracking-wide">3 Things I'm Grateful For</span>
          </div>
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-xs text-white/30 w-4">{i + 1}.</span>
                <input
                  value={entry.gratitude[i] || ''}
                  onChange={(e) => updateGratitude(i, e.target.value)}
                  placeholder={['Something small that made you smile...', 'A person who helped you today...', 'A skill or lesson you gained...'][i]}
                  className="input-dark flex-1 py-2.5"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Tomorrow's Plan */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Sun size={14} className="text-yellow-400" />
            <span className="text-xs font-semibold text-white/40 uppercase tracking-wide">Tomorrow's Plan</span>
          </div>
          <textarea
            value={entry.tomorrowPlan}
            onChange={(e) => setEntry((prev) => ({ ...prev, tomorrowPlan: e.target.value }))}
            placeholder="What are your top 3 priorities for tomorrow? What time will you wake up? Any important tasks?"
            rows={3}
            className="input-dark resize-none"
          />
        </Card>

        {/* Save */}
        <motion.div animate={saved ? { scale: [1, 1.03, 1] } : {}}>
          <Button fullWidth onClick={handleSave} size="lg" variant={saved ? 'success' : 'primary'}>
            {saved ? '✓ Saved! +30 XP' : <><Save size={16} className="inline mr-2" />Save Journal Entry</>}
          </Button>
        </motion.div>

        <div className="h-4" />
      </div>
    </div>
  );
};

export default Journal;
