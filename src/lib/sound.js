let ctx = null;
let muted = false;

try {
  muted = localStorage.getItem("qc_quiz_muted") === "1";
} catch {
  // ignore
}

function getContext() {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, type, duration, volume = 0.06, delay = 0) {
  if (muted) return;
  const audio = getContext();
  if (!audio) return;
  try {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Audio is best-effort only.
  }
}

export const sound = {
  unlock() {
    getContext();
  },
  isMuted: () => muted,
  toggleMute() {
    muted = !muted;
    try {
      localStorage.setItem("qc_quiz_muted", muted ? "1" : "0");
    } catch {
      // ignore
    }
    return muted;
  },
  click() {
    tone(520, "sine", 0.06, 0.03);
  },
  correct() {
    tone(523.25, "sine", 0.12, 0.06);
    tone(783.99, "sine", 0.18, 0.05, 0.09);
  },
  wrong() {
    tone(196, "triangle", 0.2, 0.06);
    tone(146.83, "triangle", 0.25, 0.05, 0.1);
  },
  tick() {
    tone(880, "sine", 0.04, 0.025);
  },
  finish() {
    tone(523.25, "sine", 0.14, 0.06);
    tone(659.25, "sine", 0.14, 0.06, 0.12);
    tone(783.99, "sine", 0.3, 0.06, 0.24);
  },
};
