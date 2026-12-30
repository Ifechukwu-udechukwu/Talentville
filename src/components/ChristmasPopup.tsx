import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import "./ChristmasPopup.css";

// Match EBA's Christmas greeting cadence in Lagos (UTC+1).
const STARTS_AT = Date.UTC(2026, 11, 24, 23);
const ENDS_AT = Date.UTC(2026, 11, 31, 23); // New Year takes over exactly at midnight Lagos time.
const SESSION_KEY = "talentville-christmas-greeting-appearances-2026-v2";
const MAX_APPEARANCES = 4;
const INITIAL_DELAY = 1800;
const REPEAT_DELAYS = [45_000, 120_000, 300_000] as const;

type GreetingSession = { shown: number; nextAt: number };

function isActive(now = Date.now()) {
  return now >= STARTS_AT && now < ENDS_AT;
}

function readSession(): GreetingSession {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      const { shown, nextAt } = JSON.parse(raw);
      if (Number.isInteger(shown) && shown >= 0 && shown <= MAX_APPEARANCES &&
          Number.isFinite(nextAt) && nextAt >= 0) return { shown, nextAt };
    }
  } catch {
    // An invalid or unavailable session store must not prevent the greeting.
  }
  return { shown: 0, nextAt: Date.now() + INITIAL_DELAY };
}

function defer(session: GreetingSession, now = Date.now()): GreetingSession {
  const wait = REPEAT_DELAYS[session.shown - 1];
  return { ...session, nextAt: wait === undefined ? ENDS_AT : now + wait };
}

function persist(session: GreetingSession) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // React state still enforces timing and the limit for this mounted page.
  }
}

export default function ChristmasPopup() {
  const [eligible, setEligible] = useState(() => isActive());
  const [session, setSession] = useState(readSession);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Persist the initial deadline and all subsequent appearance/dismissal state.
  useEffect(() => {
    if (eligible) persist(session);
  }, [eligible, session]);

  useEffect(() => {
    if (!eligible) return;
    const expire = () => {
      if (!isActive()) {
        dialogRef.current?.close();
        setEligible(false);
        setOpen(false);
      }
    };
    const timeout = window.setTimeout(expire, Math.max(0, ENDS_AT - Date.now()));
    document.addEventListener("visibilitychange", expire);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", expire);
    };
  }, [eligible]);

  useEffect(() => {
    if (!eligible || !loaded || open || session.shown >= MAX_APPEARANCES) return;
    const attempt = () => {
      const now = Date.now();
      const dialog = dialogRef.current;
      if (!isActive(now)) {
        setEligible(false);
        return;
      }
      if (document.hidden || now < session.nextAt || !dialog || dialog.open) return;
      // Record before another navigation can bypass the appearance limit.
      dialog.showModal();
      const next = defer({ ...session, shown: session.shown + 1 }, now);
      persist(next);
      setSession(next);
      setOpen(true);
    };
    const timeout = window.setTimeout(attempt, Math.max(0, Math.min(session.nextAt, ENDS_AT) - Date.now()));
    document.addEventListener("visibilitychange", attempt);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", attempt);
    };
  }, [eligible, loaded, open, session]);

  function dismiss() {
    if (!dialogRef.current?.open) return;
    dialogRef.current.close();
    const next = defer(session);
    persist(next);
    setSession(next);
    setOpen(false);
  }

  if (!eligible || (session.shown >= MAX_APPEARANCES && !open)) return null;

  return (
    <dialog
      ref={dialogRef}
      className="christmas-popup"
      aria-label="Merry Christmas from Talentville Africa"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="christmas-popup-card">
        <img
          src="/talentville-christmas-card.webp"
          width={640}
          height={800}
          decoding="async"
          fetchPriority="low"
          onLoad={() => setLoaded(true)}
          onError={() => setEligible(false)}
          alt="The Talentville Africa. Merry Christmas. May your season be filled with joy, love and unforgettable moments. With love, from all of us at Talentville Africa."
        />
        <button type="button" className="christmas-popup-close" onClick={dismiss} aria-label="Close Christmas greeting">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
