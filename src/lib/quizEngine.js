import { QUESTIONS } from "../data/questions.js";

export const MODES = {
  classic: {
    id: "classic",
    seconds: 15,
    multiplier: 1,
    label: { en: "Classic", ar: "عادي" },
    desc: { en: "15s per question • ×1.0 XP", ar: "15 ثانية للسؤال • نقاط ×1.0" },
  },
  hardcore: {
    id: "hardcore",
    seconds: 10,
    multiplier: 1.25,
    label: { en: "Hardcore", ar: "صعب" },
    desc: { en: "10s per question • ×1.25 XP", ar: "10 ثوانٍ للسؤال • نقاط ×1.25" },
  },
  speedrun: {
    id: "speedrun",
    seconds: 5,
    multiplier: 1.5,
    label: { en: "Speedrun", ar: "سريع" },
    desc: { en: "5s per question • ×1.5 XP", ar: "5 ثوانٍ للسؤال • نقاط ×1.5" },
  },
};

export const TOPICS = [
  {
    id: "IT",
    label: "IT & Tech | تكنولوجيا المعلومات",
    desc: "AI, Cybersecurity, Networks",
    accent: "text-sky-400 border-sky-400/30",
  },
  {
    id: "History & Science",
    label: "History & Science | التاريخ والعلوم",
    desc: "Algerian History, Physics, Space",
    accent: "text-amber-400 border-amber-400/30",
  },
  {
    id: "Coding",
    label: "Coding | البرمجة",
    desc: "Languages, Web, Algorithms",
    accent: "text-emerald-400 border-emerald-400/30",
  },
  {
    id: "Riddles",
    label: "Riddles & Puzzles | ألغاز ومنطق",
    desc: "Logic, Lateral Thinking",
    accent: "text-violet-300 border-violet-300/30",
  },
  {
    id: "Mix",
    label: "Mix & Club | مزيج ونادي",
    desc: "All topics + Club info",
    accent: "text-accent border-primary/50",
  },
];

export const SESSION_LENGTHS = [5, 10, 15, 20];

/** Splits an "English | العربية" string safely (keeps extra pipes out of the way). */
export function splitBilingual(text = "") {
  const str = String(text ?? "");
  const idx = str.indexOf("|");
  if (idx === -1) return { en: str.trim(), ar: "", single: true };
  return {
    en: str.slice(0, idx).trim(),
    ar: str.slice(idx + 1).trim(),
    single: false,
  };
}

/** Unbiased Fisher–Yates shuffle (returns a new array, never mutates input). */
export function shuffle(input) {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function countForTopic(topic) {
  if (topic === "Mix") return QUESTIONS.length;
  return QUESTIONS.filter((q) => q.topic === topic).length;
}

/**
 * Builds a quiz run:
 *  - Fisher–Yates question shuffle
 *  - Fisher–Yates option shuffle for EVERY question (correct answer is no longer always #1)
 *  - Avoids repeating questions across back-to-back runs when possible via `excludeIds`
 */
export function prepareQuizQuestions(topic, requestedCount, excludeIds = []) {
  const pool =
    topic === "Mix" ? QUESTIONS : QUESTIONS.filter((q) => q.topic === topic);
  const count = Math.min(requestedCount, pool.length);
  const excludeSet = new Set(excludeIds);

  let fresh = pool.filter((q) => !excludeSet.has(q.id));
  let selected;
  if (fresh.length >= count) {
    selected = shuffle(fresh).slice(0, count);
  } else {
    const used = shuffle(pool.filter((q) => excludeSet.has(q.id)));
    selected = [...shuffle(fresh), ...used].slice(0, count);
  }

  return selected.map((q) => {
    const options = shuffle(q.options);
    return {
      id: q.id,
      topic: q.topic,
      category: q.category,
      question: splitBilingual(q.question),
      options,
      correctIndex: options.indexOf(q.answer),
    };
  });
}

/**
 * Fair XP normalized to a 0–1000 accuracy scale (so 5/5 and 20/20 are comparable),
 * multiplied by difficulty, plus a small speed bonus (0–100) for fast correct answers.
 */
export function calculateXp(correct, total, modeId, avgRemainingRatio = 0) {
  if (!total || correct <= 0) return 0;
  const mode = MODES[modeId] ?? MODES.classic;
  const accuracy = correct / total;
  const speedBonus = Math.round(
    Math.max(0, Math.min(1, avgRemainingRatio)) * 100 * accuracy,
  );
  return Math.round((accuracy * 1000 + speedBonus) * mode.multiplier);
}

export function getRank(correct, total) {
  const ratio = total > 0 ? correct / total : 0;
  if (ratio === 1)
    return {
      title: "Code Master | سيد الكود",
      tier: "master",
      color: "text-primary",
    };
  if (ratio >= 0.75)
    return {
      title: "Quantum Thinker | مفكر كوانتوم",
      tier: "thinker",
      color: "text-accent",
    };
  if (ratio >= 0.5)
    return {
      title: "Logic Explorer | مستكشف المنطق",
      tier: "explorer",
      color: "text-gray-200",
    };
  return {
    title: "Rookie Coder | مبرمج مبتدئ",
    tier: "rookie",
    color: "text-purple-200",
  };
}
