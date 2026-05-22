// Notification utilities

export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  const result = await Notification.requestPermission();
  return result;
};

export const showNotification = (title, options = {}) => {
  if (!('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const defaultOptions = {
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-96.png',
    vibrate: [200, 100, 200],
    tag: 'comebackos',
    ...options,
  };

  if ('serviceWorker' in navigator && navigator.serviceWorker.ready) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.showNotification(title, defaultOptions);
    });
  } else {
    new Notification(title, defaultOptions);
  }
};

export const scheduleNotification = (title, body, delayMs) => {
  setTimeout(() => {
    showNotification(title, { body });
  }, delayMs);
};

export const ROUTINE_REMINDERS = [
  { time: '08:00', title: '🌅 Good Morning!', body: 'Time to crush the day. Open ComebackOS and review your routine.' },
  { time: '09:00', title: '💡 DSA Time!', body: 'Your daily coding practice starts now. One problem at a time.' },
  { time: '14:00', title: '📚 Study Session', body: 'Afternoon grind. Focus up and hit your study goals.' },
  { time: '18:00', title: '🏋️ Exercise Time', body: 'Step away from the screen. Time to move your body!' },
  { time: '20:00', title: '⚡ Development Time', body: 'Code, build, deploy. Your dev skills are growing.' },
  { time: '22:00', title: '📖 Revision Hour', body: 'Review what you learned today. Sleep learning starts now.' },
  { time: '23:30', title: '🌙 Wind Down', body: 'Time to sleep before midnight. Your streak depends on it!' },
];

export const scheduleRoutineNotifications = () => {
  if (Notification.permission !== 'granted') return;

  const now = new Date();
  const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  ROUTINE_REMINDERS.forEach(({ time, title, body }) => {
    const [h, m] = time.split(':').map(Number);
    const notifMs = todayMs + h * 3600000 + m * 60000;
    const delay = notifMs - now.getTime();
    if (delay > 0) {
      scheduleNotification(title, body, delay);
    }
  });
};
