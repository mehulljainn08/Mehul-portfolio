# Mehul Jain — Portfolio (Next.js)

A production-grade personal portfolio built with **Next.js 14**, **Framer Motion**, and **Tailwind CSS**.

## ✨ Features
- Smooth scroll-triggered animations (Framer Motion)
- Custom animated cursor with magnetic hover effect
- Typewriter effect cycling through tech phrases
- Floating terminal card with syntax highlighting
- Animated skill bars
- Mobile-responsive with hamburger menu
- Dark editorial luxury aesthetic with gold accents
- Noise grain texture overlay

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

## 🌐 Deploy on Vercel (Recommended)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Click Deploy — done! Vercel auto-detects Next.js.

## 🛠 Tech Stack
- **Next.js 14** (App Router)
- **Framer Motion** — all animations
- **Tailwind CSS** — utility styling
- **TypeScript**
- **Google Fonts** — Playfair Display, JetBrains Mono, Crimson Pro

## ✏️ Customisation
- Edit section data directly in `app/sections/*.tsx`
- Colours are in `app/globals.css` (CSS variables)
- Add new sections by creating a file in `app/sections/` and importing it in `app/page.tsx`
