# MarkPro Academy v2.0

> **Learn Marketing. Do Marketing. Get Hired.**

A complete, production-ready marketing education platform with 19 phases, 50+ lessons, gamification, AI tutor, and a printable certificate. Zero backend required — runs entirely on localStorage.

---

## ⚡ Quick Start

```bash
npm install
npm start
```

Opens at **http://localhost:3000**

---

## 🤖 Enable AI Tutor (Optional)

1. Copy `.env.example` to `.env`
2. Get your key at https://console.anthropic.com
3. Add it as `REACT_APP_ANTHROPIC_KEY=your_key_here`
4. Restart: `npm start`

> ⚠️ Your API key will be visible in browser DevTools. Use a key with a low spend limit.

---

## 🚀 Deploy to Vercel (Free, 3 steps)

1. Push this folder to a GitHub repository
2. Go to **vercel.com** → New Project → Import your repo
3. Click **Deploy** (auto-detected as React)

To enable AI Tutor on Vercel:
- Go to Project Settings → Environment Variables
- Add `REACT_APP_ANTHROPIC_KEY` with your key
- Redeploy

---

## 📚 What's Inside

### Curriculum (19 Phases, 50+ Lessons)
| # | Phase | Level |
|---|-------|-------|
| 1 | Marketing Foundations | Beginner |
| 2 | Marketing Strategy | Beginner |
| 3 | Branding | Beginner |
| 4 | Content Marketing | Intermediate |
| 5 | Copywriting | Intermediate |
| 6 | Social Media Marketing | Intermediate |
| 7 | Creative Tools: Canva & CapCut | Beginner |
| 8 | SEO | Intermediate |
| 9 | Paid Advertising | Intermediate |
| 10 | Email Marketing | Intermediate |
| 11 | Analytics & Data | Intermediate |
| 12 | AI in Marketing | Intermediate |
| 13 | Traditional Marketing | Intermediate |
| 14 | Marketing for Business Owners | Beginner |
| 15 | Marketing Career Path | Intermediate |
| 16 | Consumer Psychology | Intermediate |
| 17 | Market Research & Consumer Insights | Intermediate |
| 18 | B2B Marketing & LinkedIn | Intermediate |
| 19 | Freelancing & Portfolio Building | Intermediate |

Every lesson includes:
- 📖 Full explanation with real-world examples
- 💼 Workplace scenario
- 🛠️ Practical hands-on task
- 📚 Key terms glossary
- ⭐ Key takeaway
- 🎥 YouTube search suggestions
- 🧠 Quiz with explanations

### Gamification
- ⚡ XP system with 5 levels (Beginner → Expert Marketer)
- 🏅 23 badges (streak, phase completion, quiz mastery, XP milestones)
- 🔥 Daily streaks with XP multipliers (3-day: +10%, 7-day: +25%, 30-day: +50%)
- 🎯 Daily learning goals
- 📊 Skills radar chart (8 skill dimensions)

### Features
- 🤖 AI Marketing Tutor (Claude-powered) — personalized to your level and goals
- 🎓 Printable completion certificate with LinkedIn sharing
- 📱 Fully responsive — works on mobile and desktop
- 🔍 Searchable, filterable curriculum browser
- 📈 Progress dashboard with weekly activity chart

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Tailwind CSS 3 | Styling |
| localStorage | All state persistence (no backend needed) |
| Anthropic API | AI Tutor (claude-sonnet-4-20250514) |
| lucide-react | Icons |
| Plus Jakarta Sans + Syne | Typography |

---

## 📁 Project Structure

```
markpro-academy/
├── public/
│   └── index.html
├── src/
│   ├── App.js                    ← Router, state, toast system
│   ├── index.js                  ← React entry point
│   ├── index.css                 ← Global styles + animations
│   ├── data/
│   │   ├── curriculum.js         ← Phases 1-8 + BADGES + PATHS
│   │   └── curriculum2.js        ← Phases 9-19
│   ├── hooks/
│   │   └── useAppState.js        ← All state, localStorage, XP logic
│   ├── components/
│   │   ├── UI.jsx                ← Button, Card, ProgressBar, BadgeChip, etc.
│   │   ├── Navigation.jsx        ← Top nav + mobile bottom bar
│   │   ├── Toast.jsx             ← XP/badge notifications
│   │   └── ErrorBoundary.jsx     ← Catches runtime errors gracefully
│   └── pages/
│       ├── LandingPage.jsx       ← Marketing landing page
│       ├── Onboarding.jsx        ← 5-step personalization quiz
│       ├── Dashboard.jsx         ← Daily goals, streaks, up-next, activity
│       ├── LearnPage.jsx         ← Curriculum browser with search/filters
│       ├── LessonPage.jsx        ← Full lesson viewer + inline quiz
│       ├── ProgressPage.jsx      ← Stats, skills radar, badges, quiz history
│       ├── AITutorPage.jsx       ← Claude-powered AI chat tutor
│       └── CertificatePage.jsx   ← Printable completion certificate
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```

---

## 🎨 Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Orange | `#FF6B35` | CTAs, highlights, active states |
| Gold Accent | `#FFD700` | XP, badges, certificates |
| Dark Background | `#0F0F1A` | Page background |
| Surface | `#16213E` | Card backgrounds |
| Text | `#F0F0FF` | Primary text |
| Muted | `#8892B0` | Secondary text |

---

## 🔮 What to Build Next

1. **Supabase backend** — real user accounts, cross-device progress sync
2. **Stripe payments** — paid certificate tier, pro subscription
3. **Video lessons** — YouTube embeds or Mux.com hosting
4. **Admin panel** — manage content without touching code
5. **Community** — cohorts, leaderboard, peer review
6. **Mobile app** — React Native with same curriculum data

---

Built with ❤️ for marketing learners everywhere.
