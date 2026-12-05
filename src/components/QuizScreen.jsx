import { useEffect } from "react";
import { motion } from "framer-motion";
import { LogOut, Check, X, Clock, Code2 } from "lucide-react";
import { RANK_ICONS } from "./rankIcons.js";
import TimerRing from "./TimerRing.jsx";
import BilingualText from "./BilingualText.jsx";
import { MODES, TOPICS, getRank, splitBilingual } from "../lib/quizEngine.js";

export default function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  topic,
  mode,
  correctSoFar,
  selectedIndex,
  onAnswer,
  onExit,
  secondsLeft,
  timerRatio,
}) {
  const answered = selectedIndex !== null;
  const timedOut = selectedIndex === "TIMEOUT";
  const modeInfo = MODES[mode] ?? MODES.classic;
  const topicInfo = TOPICS.find((t) => t.id === topic);
  const rank = getRank(correctSoFar, totalQuestions);
  const rankParts = splitBilingual(rank.title);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onExit();
        return;
      }
      if (answered) return;
      const num = Number.parseInt(e.key, 10);
      if (num >= 1 && num <= 4) {
        onAnswer(num - 1);
        return;
      }
      const letterIdx = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
      if (letterIdx !== -1) onAnswer(letterIdx);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, onAnswer, onExit]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [questionIndex]);

  const progressPct = ((questionIndex + (answered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <motion.div
      key="quiz"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 md:gap-6"
    >
      <section className="glass-panel p-5 sm:p-7 md:p-9 flex flex-col relative overflow-hidden">
        <div className="absolute top-0 left-0 h-1 w-full bg-white/5">
          <div
            className="h-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex justify-between items-center gap-3 mb-5">
          <button
            type="button"
            onClick={onExit}
            className="flex items-center gap-2 px-3 py-2 min-h-[36px] rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white/80 hover:text-red-300 hover:border-red-400/40 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit & Save
          </button>
          <div className="text-right">
            <span className="text-accent font-bold text-xs sm:text-sm">
              {topicInfo ? splitBilingual(topicInfo.label).en : topic} • {questionIndex + 1} / {totalQuestions}
            </span>
            <div className="text-xs text-white/60 font-medium mt-0.5">
              {splitBilingual(question.category).en}
            </div>
          </div>
        </div>

        <div className="mb-6 min-h-[96px]">
          <h2
            lang="en"
            dir="ltr"
            className="text-lg sm:text-2xl md:text-3xl font-bold leading-snug text-left"
          >
            {question.question.en}
          </h2>
          {question.question.ar && (
            <p
              lang="ar"
              dir="rtl"
              className="text-base sm:text-xl md:text-2xl font-semibold leading-snug text-accent/80 text-right mt-2"
            >
              {question.question.ar}
            </p>
          )}
        </div>

        {answered && (
          <div
            role="status"
            className={`mb-4 flex items-center gap-2 text-sm font-bold px-4 py-2.5 rounded-xl border ${
              timedOut
                ? "bg-amber-500/10 border-amber-400/30 text-amber-300"
                : selectedIndex === question.correctIndex
                  ? "bg-green-500/10 border-green-500/30 text-green-300"
                  : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            {timedOut ? (
              <>
                <Clock className="w-4 h-4" /> Time&apos;s up! | انتهى الوقت
              </>
            ) : selectedIndex === question.correctIndex ? (
              <>
                <Check className="w-4 h-4" /> Correct! | إجابة صحيحة
              </>
            ) : (
              <>
                <X className="w-4 h-4" /> Incorrect | إجابة خاطئة
              </>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-auto">
          {question.options.map((opt, idx) => {
            const isSelected = selectedIndex === idx;
            const isCorrect = idx === question.correctIndex;
            const parts = splitBilingual(opt);

            let stateClasses = "border-white/10 bg-white/5";
            if (answered) {
              if (isCorrect) {
                stateClasses = "bg-green-500/20 border-green-500/60 text-green-200";
              } else if (isSelected) {
                stateClasses = "bg-red-500/20 border-red-500/60 text-red-200";
              } else {
                stateClasses = "opacity-40 border-white/10";
              }
            }

            return (
              <motion.button
                key={`${question.id}-${idx}`}
                type="button"
                                whileTap={answered ? {} : { scale: 0.99 }}
                onClick={() => onAnswer(idx)}
                disabled={answered}
                className={`text-left justify-start items-stretch py-4 px-4 sm:px-5 h-auto min-h-[76px] rounded-2xl border transition-colors flex gap-3 ${stateClasses} ${
                  !answered ? "hover:border-primary/60 hover:bg-primary/10 cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  className={`font-display font-black text-base sm:text-lg shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                    answered && isCorrect
                      ? "bg-green-500/30 text-green-200"
                      : answered && isSelected
                        ? "bg-red-500/30 text-red-200"
                        : "bg-primary/15 text-primary"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                  <span lang="en" dir="ltr" className="text-sm sm:text-base font-semibold break-words text-white">
                    {parts.en}
                  </span>
                  {parts.ar && (
                    <span
                      lang="ar"
                      dir="rtl"
                      className="text-xs sm:text-sm text-accent/80 text-right w-full break-words"
                    >
                      {parts.ar}
                    </span>
                  )}
                </div>
                {answered && isCorrect && <Check className="w-5 h-5 text-green-400 shrink-0 self-center" />}
                {answered && isSelected && !isCorrect && <X className="w-5 h-5 text-red-400 shrink-0 self-center" />}
              </motion.button>
            );
          })}
        </div>
        <p className="hidden md:block text-xs text-white/60 mt-4 text-center">
          Tip: Press keys 1–4 to answer • Esc to exit & save
        </p>
      </section>

      <aside className="flex flex-row lg:flex-col gap-3 sm:gap-4">
        <div className="glass-panel flex flex-col items-center justify-center p-3 sm:p-6 shrink-0">
          <TimerRing ratio={timerRatio} secondsLeft={secondsLeft} />
          <div className="stat-label mt-2">Time | الوقت</div>
        </div>

        <div className="glass-panel flex-1 p-3 sm:p-5 flex flex-col gap-3 justify-center min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            {(() => {
              const RankIcon = RANK_ICONS[rank.tier] ?? Code2;
              return <RankIcon className="w-7 h-7 text-accent shrink-0" aria-hidden="true" />;
            })()}
            <div className="min-w-0">
              <div className="stat-label">Rank | الرتبة</div>
              <BilingualText
                value={rankParts}
                enClassName="text-xs sm:text-sm font-bold leading-tight"
                arClassName="text-xs font-semibold text-accent/80 leading-tight"
                className="mt-0.5"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 border-t border-white/10 pt-2.5">
            <div className="min-w-0">
              <div className="stat-label">Mode | الوضع</div>
              <div className="text-xs sm:text-sm font-bold text-white">
                {modeInfo.label.en} <span className="text-primary">×{modeInfo.multiplier}</span>
              </div>
              <div className="text-xs text-white/65 mt-0.5">
                {correctSoFar} correct so far
              </div>
            </div>
          </div>
        </div>
      </aside>
    </motion.div>
  );
}
