import { useEffect, useState } from "react";
import { X } from "lucide-react";

// Midnight at the end of Dec 22 in Lagos (UTC+1).
const POPUP_ENDS_AT = Date.UTC(2026, 11, 22, 23, 0, 0);
const DISMISSED_KEY = "loud-christmas-concert-popup-dismissed";

function isPopupActive() {
  return Date.now() < POPUP_ENDS_AT;
}

export default function ConcertPopup() {
  const [open, setOpen] = useState(() => {
    if (!isPopupActive()) return false;
    try {
      return localStorage.getItem(DISMISSED_KEY) !== "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setOpen(false), Math.max(0, POPUP_ENDS_AT - Date.now()));
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  if (!open) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // The popup still closes when storage is unavailable.
    }
    setOpen(false);
  };

  return (
    <div className="concert-popup-backdrop" onClick={dismiss}>
      <div
        className="concert-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Loud Sing With Us 2.0 live in concert, December 22 at 7 PM"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          className="concert-popup-poster"
          src="/loud-christmas-concert.webp"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          alt="Loud Sing With Us 2.0 live in concert. Fall in love with Christmas again. December 22 at 7 PM, The Podium, Lekki."
        />
        <button className="concert-popup-close" type="button" onClick={dismiss} aria-label="Close concert announcement">
          <X aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
