import { Volume2, VolumeX } from "lucide-react";

export function Header({ screen, currentIndex, totalQuestions, liveXp, muted, onToggleMute }) {
  return (
    <>
      <header className="w-full px-4 sm:px-6 md:px-[60px] pt-3 md:pt-4 z-20 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs text-accent/90 font-semibold truncate">
            University Center El Bayadh <span className="text-accent/60">|</span>{" "}
            <span lang="ar" dir="rtl">المركز الجامعي البيض</span>
          </div>
          <h1 className="font-display text-[24px] sm:text-[32px] md:text-[42px] font-black leading-[1.05] tracking-tight uppercase">
            Media&communication<span className="text-primary"></span>
          </h1>
        </div>

        <div className="flex items-center gap-3 sm:gap-6 shrink-0 pt-1">
          {screen === "quiz" && (
            <div className="text-right">
              <div className="stat-label">Session</div>
              <div className="stat-value text-sm sm:text-lg tabular-nums">
                {Math.min(currentIndex + 1, totalQuestions)} / {totalQuestions}
              </div>
            </div>
          )}
          <div className="text-right">
            <div className="stat-label">XP</div>
            <div className="stat-value text-sm sm:text-lg tabular-nums">{liveXp}</div>
          </div>
          {/* unslop-anything-ignore icon-tile */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
            title={muted ? "Unmute" : "Mute"}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full px-4 sm:px-6 md:px-[60px] pb-3 md:pb-4 flex flex-col sm:flex-row justify-between items-center gap-1 text-xs text-white/60 font-medium z-20">
      <div className="flex items-center gap-2">
       CLUB Media&communication  — Scientific Showpiece {year}
      </div>
      <div className="text-center sm:text-right">
        Algerian Science Day Exhibition • El Bayadh
      </div>
    </footer>
  );
}
