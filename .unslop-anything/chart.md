# Chart

Stack: React 19 + Vite 7 + Tailwind CSS v4 + framer-motion + lucide-react
Platforms: web (desktop kiosk/laptop + mobile touch)
Visits: on

## Top tasks
1. Play a bilingual EN/AR scientific quiz (Setup → Topic → Quiz → Result) and view the local leaderboard.

## Users and context
University Center El Bayadh science-exhibition visitors on a kiosk/laptop or phone; bilingual Arabic & English.

## Brand
- Color: Brand violet `#6b38fb` (primary) + lavender `#c8b1ff` (accent) on `#0a0512` / `#120b20` surfaces; green/red/amber reserved for answer & timeout feedback.
- Type: Space Grotesk 700 (display), Inter 400/600/800 (UI), Cairo 600/700/800 (Arabic).
- Keep: Uppercase display headings (`font-display`), atom mark, subtle particle constellation background (static under prefers-reduced-motion), red glow ONLY on the final-3s timer urgency state.
- Style: none (Quantum Code Club exhibition brand, light Unslop treatment 2026-12-04)

## Accepted
- glow-shadow on TimerRing urgent state (≤3s remaining); icon-tile false positive on the real 40px mute icon button.

## Off limits
- Game rules, scoring/XP formulas, gesture classification thresholds, MediaPipe pipeline, and bilingual question bank: functional behavior must not change during UI treatment.
