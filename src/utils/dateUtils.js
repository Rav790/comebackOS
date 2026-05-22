import { format, isToday, isYesterday, startOfWeek, eachDayOfInterval, subDays, addDays } from 'date-fns';

export const formatDate = (date) => format(new Date(date), 'yyyy-MM-dd');
export const formatTime = (date) => format(new Date(date), 'HH:mm');
export const formatDisplay = (date) => format(new Date(date), 'MMMM d, yyyy');
export const formatShort = (date) => format(new Date(date), 'MMM d');
export const formatDay = (date) => format(new Date(date), 'EEEE');

export const todayStr = () => formatDate(new Date());
export const nowMs = () => Date.now();

export const getWeekDays = () => {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end: addDays(start, 6) });
};

export const getLast7Days = () => {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => subDays(today, 6 - i));
};

export const getLast30Days = () => {
  const today = new Date();
  return Array.from({ length: 30 }, (_, i) => subDays(today, 29 - i));
};

export const getLast12Weeks = () => {
  const today = new Date();
  return Array.from({ length: 84 }, (_, i) => subDays(today, 83 - i));
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Good night';
};

export const getDayOfYear = (date = new Date()) => {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
};

export const minutesToHours = (minutes) => {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

export const timeToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

export const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export { isToday, isYesterday, format, subDays, addDays };
