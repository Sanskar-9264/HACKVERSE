# 🚀 HackVerse 2026 — Premier Hackathon Landing Web App

A state-of-the-art, high-performance recruitment hackathon web platform built with **Next.js 15 (App Router)**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, **React Hook Form + Zod**, and **next-themes**.

![HackVerse Banner](https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80)

---

## ✨ Features Highlight

### 🎯 Mandatory & Core Features
- **Hero Section**: High-impact neon typography, live status pill, quick countdown widget, and dual primary CTA buttons.
- **About & Track Showcase**: Overview of the hackathon mission, stat counters, and 4 specialized tracks (*AI & Autonomous Agents*, *Web3 & Decentralized Tech*, *Open Innovation*, *HealthTech & Bio-Informatics*).
- **Interactive Schedule & Timeline**: Tabbed schedule switcher (Day 1, Day 2, Day 3) with category filtering (*Keynote*, *Workshop*, *Hacking*, *Mentorship*, *Judging*, *Social*).
- **3D Podium Prizes**: Metal-gradient cards for top 3 grand champions, prize perk breakdowns, and special category award cards.
- **Tiered Sponsors Grid**: Partner cards categorized into Title, Platinum, Gold, and Silver tiers with sponsor perk details.
- **Registration Form**: Full interactive registration form powered by **React Hook Form** + **Zod** schema validation, team format selector, real-time error feedback, and celebratory confetti shower upon submission.

### ⭐ Bonus & Premium Experience
- 🌙 **Dark / Light Mode**: Integrated `next-themes` toggle with smooth icon rotations.
- ⏳ **Live Countdown Timer**: Real-time ticker counting down to event launch.
- ✨ **Framer Motion Animations**: Scroll-triggered reveals, interactive tabs, modal lightbox transitions, and floating blob background effects.
- 💎 **Glassmorphism Design System**: Modern backdrop-filter cards (`.glass-card`, `.glass-nav`), glowing text accents (`.glow-text`), and cyber grid overlay patterns.
- 🖼️ **Gallery Lightbox**: Interactive visual showcase grid with image modal overlay viewer.
- 📱 **Fully Responsive**: Optimised for mobile devices, tablets, and high-res desktop screens.

---

## 🛠️ Tech Stack & Dependencies

* **Core**: Next.js 15 (App Router), React 19, JavaScript (JSX)
* **Styling**: Tailwind CSS, Vanilla CSS Glassmorphism
* **Animations**: Framer Motion
* **Forms & Validation**: React Hook Form, Zod (`@hookform/resolvers`)
* **Theme**: `next-themes`
* **Icons**: `react-icons` (Hi2, Fa6)
* **Effects**: `canvas-confetti`

---

## 📂 Project Structure

```text
hackverse/
│
├── app/
│   ├── globals.css         # Custom design tokens, glassmorphism & blob keyframes
│   ├── layout.js          # SEO metadata, Google fonts, and ThemeProvider
│   ├── page.js            # Main landing page assembling all components
│   └── favicon.ico
│
├── components/
│   ├── Navbar.jsx          # Glassmorphic nav with scroll spy & mobile drawer
│   ├── Hero.jsx            # Gradient hero, live status pill & CTA buttons
│   ├── About.jsx           # Mission statement, stats counters & track cards
│   ├── Countdown.jsx       # Real-time ticking countdown timer
│   ├── Schedule.jsx        # Tabbed interactive 3-day timeline with filters
│   ├── Prizes.jsx          # 3D podium layout & category award cards
│   ├── Sponsors.jsx        # Tiered partner grid & sponsor CTA banner
│   ├── Gallery.jsx         # Image grid with modal lightbox viewer
│   ├── Registration.jsx   # React Hook Form + Zod validation & confetti
│   ├── FAQ.jsx             # Expandable accordion Q&A section
│   ├── Footer.jsx          # Newsletter subscription, social links & back-to-top
│   ├── ThemeToggle.jsx     # Sun/Moon theme toggle button
│   ├── AnimatedSection.jsx # Framer motion scroll wrapper
│   ├── SectionHeading.jsx  # Uniform gradient title & badge component
│   └── ThemeProvider.jsx   # Client hydration-safe next-themes wrapper
│
├── lib/
│   └── constants.js        # Event schedule, track data, prizes & sponsors
│
├── package.json
└── README.md
```

---

## 🚀 Getting Started

1. **Clone & Navigate**:
   ```bash
   cd hackverse
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📸 SEO & Accessibility

- Single `<h1>` tag with clear hierarchy (`<h2>`, `<h3>`).
- Semantic HTML5 layout tags (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`).
- OpenGraph metadata tags configured in `app/layout.js`.
- Keyboard accessible inputs and screen-reader labels.
