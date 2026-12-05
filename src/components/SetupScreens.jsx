import { motion } from "framer-motion";
import {
  ArrowLeft,
  Cpu,
  BookOpen,
  Code2,
  BrainCircuit,
  Shuffle,
} from "lucide-react";
import {
  MODES,
  TOPICS,
  SESSION_LENGTHS,
  countForTopic,
} from "../lib/quizEngine.js";
import { sound } from "../lib/sound.js";

const TOPIC_ICONS = {
  IT: Cpu,
  "History & Science": BookOpen,
  Coding: Code2,
  Riddles: BrainCircuit,
  Mix: Shuffle,
};

export function SetupScreen({
  firstName,
  lastName,
  mode,
  onFirstNameChange,
  onLastNameChange,
  onModeChange,
  onNext,
  onBack,
}) {
  const canContinue = firstName.trim().length > 0 && lastName.trim().length > 0;

  return (
    <motion.div
      key="setup"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      className="w-full max-w-lg"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canContinue) {
            sound.click();
            onNext();
          }
        }}
        className="glass-panel p-6 sm:p-8 md:p-10 space-y-6 relative overflow-hidden"
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to menu"
          className="absolute top-4 left-4 p-2 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors z-20"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />

        <div className="text-center space-y-2 pt-4 relative z-10">
          <h2 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight">
            Player Setup
          </h2>
          <p className="text-accent/80 text-sm">
            Enter your name to join the leaderboard | سجّل اسمك للمنافسة
          </p>
        </div>

        <div className="space-y-5 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="firstName" className="stat-label block ml-1">
                First Name | الاسم
              </label>
              <input
                id="firstName"
                name="given-name"
                type="text"
                autoComplete="given-name"
                maxLength={24}
                value={firstName}
                onChange={(e) => onFirstNameChange(e.target.value)}
                placeholder="First name..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-base text-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-[border-color,box-shadow] placeholder:text-white/40"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="lastName" className="stat-label block ml-1">
                Last Name | اللقب
              </label>
              <input
                id="lastName"
                name="family-name"
                type="text"
                autoComplete="family-name"
                maxLength={24}
                value={lastName}
                onChange={(e) => onLastNameChange(e.target.value)}
                placeholder="Last name..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-base text-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-[border-color,box-shadow] placeholder:text-white/40"
              />
            </div>
          </div>

          <fieldset className="space-y-3">
            <legend className="stat-label ml-1 mb-2">Select Mode | اختر الوضع</legend>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {Object.values(MODES).map((m) => {
                const selected = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onModeChange(m.id);
                    }}
                    aria-pressed={selected}
                    className={`py-3 px-2 rounded-xl border transition-colors flex flex-col items-center gap-1 ${
                      selected
                        ? "bg-primary border-primary text-white ring-2 ring-accent/50"
                        : "bg-white/5 border-white/10 text-white/80 hover:border-white/30"
                    }`}
                  >
                    <span className="text-xs font-bold">
                      {m.label.en}
                    </span>
                    <span className="text-[10px] opacity-80 font-semibold">{m.desc.en}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <button
          type="submit"
          disabled={!canContinue}
          className="btn-Media&communication btn-Media&communication-primary w-full py-4 text-lg disabled:opacity-30"
        >
          Next Step | التالي
        </button>
      </form>
    </motion.div>
  );
}

export function TopicScreen({ sessionLength, onLengthChange, onSelectTopic, onBack }) {
  return (
    <motion.div
      key="topics"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      className="w-full max-w-2xl"
    >
      <div className="glass-panel p-5 sm:p-8 md:p-10 space-y-6 relative overflow-hidden max-h-[85vh] overflow-y-auto custom-scrollbar">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to player setup"
          className="absolute top-4 left-4 p-2 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors z-20"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="text-center space-y-1 pt-4">
          <h2 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight">
            Select Topic | اختر المجال
          </h2>
          <p className="text-accent/80 text-sm">
            Choose your field of expertise to begin the challenge.
          </p>
        </div>

        <div className="bg-white/5 p-3 sm:p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="stat-label">Session Length</span>
            <span lang="ar" className="text-[11px] text-accent/50 font-bold">
              عدد الأسئلة
            </span>
          </div>
          <div className="flex gap-2" role="group" aria-label="Number of questions">
            {SESSION_LENGTHS.map((len) => (
              <button
                key={len}
                type="button"
                onClick={() => {
                  sound.click();
                  onLengthChange(len);
                }}
                aria-pressed={sessionLength === len}
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl text-sm font-bold transition-colors flex items-center justify-center ${
                  sessionLength === len
                    ? "bg-primary text-white ring-2 ring-accent/50 border border-primary"
                    : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10"
                }`}
              >
                {len}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {TOPICS.map((t) => {
            const Icon = TOPIC_ICONS[t.id] ?? Shuffle;
            const available = countForTopic(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTopic(t.id)}
                className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-primary/60 active:scale-[0.99] transition-[background-color,border-color,transform] text-left"
              >
                <Icon className={`w-6 h-6 mt-0.5 shrink-0 ${t.accent.split(" ")[0]}`} aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-black text-sm sm:text-base uppercase tracking-tight leading-snug">
                    {t.label}
                  </div>
                  <div className="text-xs text-accent/85 mt-1 font-medium">{t.desc}</div>
                  <div className="text-xs text-white/60 mt-2 font-medium tabular-nums">
                    {Math.min(sessionLength, available)} questions • {available} in bank
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2 text-white/70 text-sm font-semibold hover:text-white transition-colors py-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Setup
        </button>
      </div>
    </motion.div>
  );
}
