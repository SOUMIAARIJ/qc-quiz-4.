import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Trash2, Trophy } from "lucide-react";

const FILTERS = ["all", "classic", "hardcore", "speedrun"];

export default function LeaderboardScreen({ entries, onBack, onClear }) {
  const [modeFilter, setModeFilter] = useState("all");
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = entries
    .filter((e) => modeFilter === "all" || e.mode === modeFilter)
    .slice(0, 15);

  return (
    <motion.div
      key="leaderboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-xl"
    >
      <div className="glass-panel p-5 sm:p-8 space-y-5">
        <div className="text-center space-y-1">
          <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-1" />
          <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Leaderboard | المتصدرون
          </h2>
          <p className="text-accent/85 text-xs sm:text-sm">
            Top Media&communication  of the Exhibition (personal bests)
          </p>
        </div>

        <div className="flex gap-2 justify-center flex-wrap" role="group" aria-label="Filter by mode">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setModeFilter(f)}
              aria-pressed={modeFilter === f}
              className={`px-3.5 py-2 min-h-[36px] rounded-full text-xs font-bold capitalize border transition-colors ${
                modeFilter === f
                  ? "bg-primary border-primary text-white"
                  : "bg-white/5 border-white/10 text-white/75 hover:text-white hover:border-white/25"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="divide-y divide-white/10 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar border-y border-white/10">
          {filtered.length > 0 ? (
            filtered.map((e, idx) => (
              <div
                key={`${e.firstName}-${e.lastName}-${e.mode}-${e.topic}-${e.total}-${idx}`}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                      idx < 3 ? "bg-primary text-white" : "bg-white/10 text-white/75"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm sm:text-base truncate">
                      {e.firstName} {e.lastName}
                    </div>
                    <div className="text-xs text-white/65 truncate">
                      {e.mode} • {e.topic}
                      {e.total > 0 ? ` • ${e.correct}/${e.total}` : ""} • {e.date}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg sm:text-xl font-black text-primary tabular-nums">
                    {e.xp}
                  </div>
                  <div className="text-[11px] text-white/60 font-medium">XP</div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-white/65 text-sm">
              No entries yet. Be the first!
            </div>
          )}
        </div>

        {entries.length > 0 &&
          (confirmClear ? (
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs">
              <span className="text-red-200 font-semibold">Reset all scores on this device?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onClear();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-red-500 text-white font-bold"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white font-bold"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="mx-auto flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-medium text-white/65 hover:text-red-300 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Reset device scores
            </button>
          ))}

        <button type="button" onClick={onBack} className="btn-Media&communication w-full py-3.5">
          <ArrowLeft className="w-4 h-4" /> Back to Menu
        </button>
      </div>
    </motion.div>
  );
}
