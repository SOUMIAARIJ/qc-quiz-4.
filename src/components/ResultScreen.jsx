import { motion } from "framer-motion";
import { Trophy, RotateCcw, LayoutGrid, Home } from "lucide-react";
import { RANK_ICONS } from "./rankIcons.js";

function RankBadgeIcon({ tier }) {
  const Icon = RANK_ICONS[tier] ?? Trophy;
  return <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />;
}
import BilingualText from "./BilingualText.jsx";
import { MODES, getRank } from "../lib/quizEngine.js";

export default function ResultScreen({
  result,
  playerName,
  onPlayAgain,
  onChangeTopic,
  onMainMenu,
}) {
  const { correct, total, xp, completed, mode } = result;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const rank = getRank(correct, total);
  const modeInfo = MODES[mode] ?? MODES.classic;

  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="w-full max-w-xl text-center"
    >
      <div className="glass-panel p-6 sm:p-10 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="space-y-3">
          <Trophy className="w-12 h-12 sm:w-14 sm:h-14 text-yellow-400 mx-auto" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight">
            {completed ? "Quiz Completed" : "Progress Saved"}
            <span lang="ar" dir="rtl" className="block text-xl sm:text-2xl text-accent/80 mt-1">
              {completed ? "اكتملت المسابقة" : "تم حفظ التقدم"}
            </span>
          </h2>
          <p className="text-primary font-bold text-lg sm:text-xl break-words">{playerName}</p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-white/10 py-3 border-y border-white/10">
          <div className="px-2 sm:px-4 py-1">
            <div className="stat-label">Score</div>
            <div className="font-display text-2xl sm:text-4xl font-black text-primary mt-1 tabular-nums">
              {correct}
              <span className="text-base sm:text-xl text-white/50">/{total}</span>
            </div>
          </div>
          <div className="px-2 sm:px-4 py-1">
            <div className="stat-label">Accuracy</div>
            <div className="font-display text-2xl sm:text-4xl font-black text-white mt-1 tabular-nums">
              {pct}%
            </div>
          </div>
          <div className="px-2 sm:px-4 py-1">
            <div className="stat-label">Total XP</div>
            <div className="font-display text-2xl sm:text-4xl font-black text-accent mt-1 tabular-nums">
              {xp}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-base sm:text-lg font-bold">
          <RankBadgeIcon tier={rank.tier} />
          <BilingualText
            value={rank.title}
            className="flex flex-wrap items-center justify-center gap-x-2"
            enClassName="inline font-bold text-accent"
            arClassName="inline text-white/85"
          />
        </div>
        <p className="text-xs text-white/65 -mt-3">
          {modeInfo.label.en} mode • ×{modeInfo.multiplier} multiplier
        </p>

        <div className="grid gap-3 pt-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="btn-Media&communication btn-Media&communication-primary text-base sm:text-lg py-4"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again | العب مجدداً
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" onClick={onChangeTopic} className="btn-Media&communication text-sm py-3">
              <LayoutGrid className="w-4 h-4" />
              Change Topic
            </button>
            <button type="button" onClick={onMainMenu} className="btn-Media&communication text-sm py-3">
              <Home className="w-4 h-4" />
              Main Menu
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
