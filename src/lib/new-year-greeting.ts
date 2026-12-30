// Lagos local time (UTC+1). The greeting runs through January 10 inclusive.
export const NEW_YEAR_START = Date.UTC(2026, 11, 31, 23);
export const NEW_YEAR_END = Date.UTC(2027, 0, 10, 23);
export const NEW_YEAR_KEY = "talentville-new-year-stage-2027-v1";
export const MAX_SHOWS = 4;
export const INITIAL_DELAY = 1800;
export const WAITS = [45_000, 120_000, 300_000] as const;
export type Session = { shown: number; nextAt: number };

export const isNewYear = (now = Date.now()) => now >= NEW_YEAR_START && now < NEW_YEAR_END;
export function nextChange(now = Date.now()) {
  if (now < NEW_YEAR_START) return NEW_YEAR_START;
  if (now < NEW_YEAR_END) return NEW_YEAR_END;
  return null;
}
export function readSession(raw: string | null, now = Date.now()): Session {
  try {
    const s = raw && JSON.parse(raw);
    if (s && Number.isInteger(s.shown) && s.shown >= 0 && s.shown <= MAX_SHOWS &&
      Number.isFinite(s.nextAt) && s.nextAt >= 0) return { shown: s.shown, nextAt: s.nextAt };
  } catch { /* Invalid storage starts a fresh schedule. */ }
  return { shown: 0, nextAt: now + INITIAL_DELAY };
}
export function defer(s: Session, now = Date.now()): Session {
  const delay = WAITS[s.shown - 1];
  return { ...s, nextAt: delay === undefined ? NEW_YEAR_END : now + delay };
}
export const canShow = (s: Session, now = Date.now()) => isNewYear(now) && s.shown < MAX_SHOWS && now >= s.nextAt;
export const record = (s: Session, now = Date.now()) => canShow(s, now) ? defer({ ...s, shown: s.shown + 1 }, now) : s;
export function subscribe(notify: () => void) {
  let timer = 0;
  const wake = () => {
    window.clearTimeout(timer);
    notify();
    const now = Date.now(), next = nextChange(now);
    if (next !== null) timer = window.setTimeout(wake, Math.min(next - now, 2_147_483_647));
  };
  wake();
  window.addEventListener("focus", wake);
  document.addEventListener("visibilitychange", wake);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("focus", wake);
    document.removeEventListener("visibilitychange", wake);
  };
}
export const inactive = () => false;
