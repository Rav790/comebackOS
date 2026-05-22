# ComebackOS 🚀

> Your personal operating system for discipline, focus & placement prep.

A full-stack Progressive Web App built for college students preparing for tech placements — designed to rebuild discipline, focus, consistency, and life management.

---

## ✨ Features

| Feature               | Description                                                        |
| --------------------- | ------------------------------------------------------------------ |
| 🎯 **Dashboard**      | Daily progress, streak counter, mood check-in, quick stats         |
| 📅 **Daily Routine**  | Timeline-based task system with categories, priorities, XP rewards |
| 🍅 **Pomodoro Timer** | 25/5, 45/10, Deep Work modes with fullscreen focus mode            |
| 💡 **DSA Tracker**    | LeetCode problem log, topic progress, daily streak                 |
| ⚡ **Dev Tracker**    | Skill progress bars, project milestones, GitHub links              |
| 🔥 **Habit Tracker**  | Daily habits with GitHub-style heatmap, streak tracking            |
| 📊 **Analytics**      | Recharts graphs: study hours, habits, DSA activity                 |
| 📝 **Journal**        | Daily reflection, mood tracker, gratitude log                      |
| 🏆 **Achievements**   | XP system, 11 badges, 7-level progression                          |
| 🔔 **Notifications**  | Browser push notifications for daily reminders                     |
| 📱 **PWA**            | Installable on Android, works offline                              |

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite + TailwindCSS v4 + Framer Motion
- **State:** Zustand (with localStorage persistence)
- **Database:** IndexedDB via `idb` library
- **Charts:** Recharts
- **Icons:** Lucide React
- **PWA:** vite-plugin-pwa + Workbox
- **Backend:** Node.js + Express (ready for MongoDB sync)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone / navigate to project
cd comeback

# Install frontend dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Backend (Optional)

```bash
cd server
npm install
npm run dev
```

Backend runs at [http://localhost:3001](http://localhost:3001)

---

## 📱 Install as PWA on Android

1. Open the app in **Chrome on Android**
2. Tap the menu (⋮) in the top right
3. Select **"Add to Home Screen"**
4. Tap **"Install"**

The app will appear on your home screen and work offline!

---

## 🔔 Push Notifications

To enable notifications:

1. Open the app → Settings
2. Toggle "Daily Reminders"
3. Allow notifications when prompted

For **production Web Push** (notifications even when app is closed):

1. Generate VAPID keys: `npx web-push generate-vapid-keys`
2. Add them to `server/.env`:
   ```
   VAPID_PUBLIC_KEY=your_public_key
   VAPID_PRIVATE_KEY=your_private_key
   ```
3. Implement subscription storage in `server/index.js`

---

## 🌐 Deployment

### Vercel Frontend Deploy

This repo is ready for Vercel as a Vite single-page app.

1. Push the latest code to GitHub.
2. Open Vercel and choose **New Project**.
3. Import the GitHub repo `Rav790/comebackOS`.
4. Keep the framework preset as **Vite**.
5. Use these settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Deploy the project.
7. If you use deep links like `/journal` or `/settings`, the included `vercel.json` handles SPA routing.

### Backend (Optional)

The app currently works without the backend because state is stored locally in IndexedDB and Zustand persistence.

If you want the Express API live for future sync features, deploy `server/` separately on Render, Railway, Fly.io, or a similar Node host:

```bash
cd server
npm install
npm start
```

Set `CORS_ORIGIN` to your Vercel domain after the frontend is live.

---

## 📁 Project Structure

```
comeback/
├── public/
│   ├── manifest.json        # PWA manifest
│   ├── favicon.svg          # App favicon
│   └── icons/               # PWA icons (all sizes)
├── src/
│   ├── components/
│   │   ├── ui/              # Button, Card, Modal, Badge, etc.
│   │   └── layout/          # Header, BottomNav
│   ├── pages/               # All 10 pages
│   ├── store/               # Zustand stores (6 stores)
│   └── utils/               # db, dateUtils, constants, notifications
├── server/
│   └── index.js             # Express API
├── vite.config.js           # Vite + PWA config
└── index.html               # HTML entry point
```

---

## 🎨 Design System

- **Background:** Deep black `#0a0a0f`
- **Cards:** Glassmorphism with subtle borders
- **Accent:** Neon blue `#4f8ef7` → Purple `#a855f7`
- **Typography:** Inter (body) + Space Grotesk (headings) + JetBrains Mono (code)
- **Animations:** Framer Motion throughout

---

## 🏗️ Adding MongoDB Sync (Future)

1. Install: `npm install mongoose` in server/
2. Create `server/.env`:
   ```
   MONGODB_URI=mongodb+srv://...
   ```
3. Add Mongoose models to `server/models/`
4. Implement sync endpoints in `server/index.js`
5. Add sync trigger in frontend `useAppStore.js`

---

## 💡 Tips

- **Complete tasks** to earn XP and level up
- **Solve DSA problems** to maintain your coding streak
- **Check in habits** every day to build your heatmap
- **Use Focus Mode** in Pomodoro for distraction-free work
- **Write in your journal** daily for reflection and clarity

---

_"The comeback is always stronger than the setback."_ — ComebackOS
