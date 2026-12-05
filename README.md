# Quantum Code Quiz (v2.0 — Fixed & Rebuilt)

Bilingual (EN | AR) science, coding, history & logic quiz for **Quantum Code Club — Scientific Showpiece**, University Center El Bayadh.

## Stack
- Vite 7 + React 19 (JS/JSX) + Tailwind CSS v4
- Framer Motion, Lucide icons, canvas-confetti
- Self-hosted subset fonts (`@fontsource/inter`, `@fontsource/space-grotesk`, `@fontsource/cairo` Arabic subset) — zero external requests

## Quick start
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs static site to dist/
npm run preview   # serve dist/ locally
```

## Deploy to Netlify
1. **Git-connected (recommended):** push this folder to a repo and import it in Netlify. `netlify.toml` already sets `npm run build`, `publish = "dist"`, Node 20, SPA fallback redirects and immutable asset caching.
2. **Manual drag-and-drop:** run `npm run build` and drag the **`dist/` folder** (or the provided `qc-quiz-netlify.zip`) into Netlify Drop.

## What changed vs the original `qcquiz.netlify.app`
- **Fair gameplay:** both questions AND answer options are shuffled with unbiased Fisher–Yates (the original always put the correct answer in slot `01`).
- **Expanded bank:** 88 bilingual questions — 20 IT, 20 History & Science, 20 Coding, 20 Riddles, 8 Club (+ Mix). Selecting 10/15/20 questions in Coding, Riddles, etc. now actually serves that many unique questions. Fixed the broken Q13 ("All of above" duplicate option).
- **Safe timers & exit:** deadline-based countdown, synchronous double-answer guard, cancellable feedback timer (clicking Exit/Esc during answer feedback no longer yanks you back or double-saves).
- **Fair XP & ranks:** XP is normalized to a 0–1000 accuracy scale × mode multiplier + speed bonus, so 5-question and 20-question runs are comparable. Rank uses full-session ratio consistently with the confetti threshold.
- **Real leaderboard:** lazy one-time storage load, safe JSON parsing, legacy data migration, personal-best-only updates per player + mode + topic + length, mode filter, and an optional reset button.
- **UI/a11y fixes:** closed SVG timer ring at every size, proper `dir="rtl"`/`lang="ar"` on Arabic text with Cairo font, no blank Arabic line on single-language answers, keyboard `1–4` / `A–D` to answer, `Enter` to submit setup, `Esc` to exit & save, `maxLength` on inputs, dynamic footer year, mute toggle persisted.

## Live URL (v2.1.0 — Unslop-treated)

- **Vercel production:** https://qc-quiz.vercel.app
- **UI/UX audit:** Treated with [`erkamyaman/unslop-anything`](https://github.com/erkamyaman/unslop-anything) v3.3.1 — **0 detector findings** (`.unslop-anything/chart.md` + `.unslop-anything/visits/`).
- **Vercel public access:** In Vercel → Project → Settings → Deployment Protection → set **Vercel Authentication** to **Disabled** so exhibition visitors don't hit a Vercel SSO screen.
