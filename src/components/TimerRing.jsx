const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerRing({ ratio, secondsLeft }) {
  const urgent = secondsLeft <= 3;
  const offset = CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, ratio)));

  return (
    <div
      className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 shrink-0"
      role="timer"
      aria-live="off"
      aria-label={`${secondsLeft} seconds remaining`}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          fill="transparent"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          fill="transparent"
          stroke={urgent ? "#ef4444" : "#6b38fb"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 100ms linear, stroke 200ms ease",
            // unslop-anything-ignore glow-shadow — red glow only in the final 3s urgency state
            filter: urgent ? "drop-shadow(0 0 6px rgba(239,68,68,0.5))" : "none",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`font-display text-xl sm:text-3xl md:text-4xl font-extrabold tabular-nums ${
            urgent ? "text-red-400" : "text-white"
          }`}
        >
          {secondsLeft}
          <span className="text-base sm:text-lg">s</span>
        </span>
      </div>
    </div>
  );
}
