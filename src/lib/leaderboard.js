const STORAGE_KEY = "quantum_leaderboard_v2";
const LEGACY_KEY = "quantum_leaderboard";
const MAX_ENTRIES = 50;

const normalizeName = (s) => String(s ?? "").trim().replace(/\s+/g, " ").toLowerCase();

function isValidEntry(e) {
  return (
    e &&
    typeof e.firstName === "string" &&
    typeof e.lastName === "string" &&
    Number.isFinite(e.xp)
  );
}

/** Safely reads and migrates legacy entries. Never throws on corrupted storage. */
export function loadLeaderboard() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (Array.isArray(parsed)) return parsed.filter(isValidEntry);
    }
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (Array.isArray(legacy)) {
        return legacy
          .filter((e) => e && typeof e.score === "number")
          .map((e) => ({
            firstName: String(e.firstName ?? ""),
            lastName: String(e.lastName ?? ""),
            xp: Number(e.score) || 0,
            correct: Math.round((Number(e.score) || 0) / 100),
            total: 0,
            mode: e.mode || "classic",
            topic: e.topic || "Mix",
            date: e.date || "",
          }));
      }
    }
  } catch {
    // Corrupted JSON or storage blocked (private mode) — start fresh safely.
  }
  return [];
}

export function saveLeaderboard(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    // Storage full / unavailable: leaderboard still works in-memory for this session.
  }
}

export function sortLeaderboard(entries) {
  return [...entries].sort(
    (a, b) =>
      b.xp - a.xp ||
      (b.total || 0) - (a.total || 0) ||
      (b.correct || 0) - (a.correct || 0) ||
      (a.updatedAt || 0) - (b.updatedAt || 0),
  );
}

/**
 * Records a run. Replaces an existing entry for the same player + mode + topic + length
 * ONLY if the new XP is higher (personal best is preserved).
 */
export function recordScore(entries, entry) {
  const firstKey = normalizeName(entry.firstName);
  const lastKey = normalizeName(entry.lastName);
  const clean = {
    ...entry,
    firstName: String(entry.firstName).trim().replace(/\s+/g, " "),
    lastName: String(entry.lastName).trim().replace(/\s+/g, " "),
    updatedAt: Date.now(),
  };

  const existingIdx = entries.findIndex(
    (e) =>
      normalizeName(e.firstName) === firstKey &&
      normalizeName(e.lastName) === lastKey &&
      e.mode === clean.mode &&
      e.topic === clean.topic &&
      (e.total || 0) === clean.total,
  );

  let next;
  if (existingIdx !== -1) {
    if (entries[existingIdx].xp >= clean.xp) return entries;
    next = entries.map((e, i) => (i === existingIdx ? clean : e));
  } else {
    next = [...entries, clean];
  }

  return sortLeaderboard(next).slice(0, MAX_ENTRIES);
}

export function clearLeaderboardStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    // ignore
  }
}
