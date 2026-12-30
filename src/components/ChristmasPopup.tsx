import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import "./ChristmasPopup.css";

// Christmas greeting extended through New Year's Day in Lagos (UTC+1).
const STARTS_AT = Date.UTC(2026, 11, 24, 23);
const ENDS_AT = Date.UTC(2027, 0, 1, 23);
const DISMISSED_KEY = "talentville-christmas-2026-new-year-extension-dismissed";
const SHOW_DELAY = 1200;

function shouldShow() {
  const now = Date.now();
  if (now < STARTS_AT || now >= ENDS_AT) return false;
  try {
    return localStorage.getItem(DISMISSED_KEY) !== "true";
  } catch {
    return true;
  }
}

export default function ChristmasPopup() {
  const [eligible, setEligible] = useState(shouldShow);
  const [loaded, setLoaded] = useState(false);
  const [delayElapsed, setDelayElapsed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!eligible) return;
    const delay = window.setTimeout(() => setDelayElapsed(true), SHOW_DELAY);
    const expiry = window.setTimeout(() => setEligible(false), Math.max(0, ENDS_AT - Date.now()));
    const recheck = () => {
      if (!shouldShow()) setEligible(false);
    };
    document.addEventListener("visibilitychange", recheck);
    window.addEventListener("storage", recheck);
    return () => {
      window.clearTimeout(delay);
      window.clearTimeout(expiry);
      document.removeEventListener("visibilitychange", recheck);
      window.removeEventListener("storage", recheck);
    };
  }, [eligible]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!eligible || !loaded || !delayElapsed || !dialog) return;
    // Network callbacks can run before expiry timers when a sleeping tab resumes.
    if (!shouldShow()) {
      setEligible(false);
      return;
    }
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [eligible, loaded, delayElapsed]);

  function dismiss() {
    try {
      localStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // Closing still works if storage is unavailable.
    }
    setEligible(false);
  }

  if (!eligible) return null;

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
