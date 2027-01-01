import { useEffect, useRef, useState, useLayoutEffect, type CSSProperties } from "react";
import { ArrowRight, X } from "lucide-react";
import logo from "@/assets/navbar-logo.webp";
import { canShow, defer, isNewYear, MAX_SHOWS, NEW_YEAR_KEY, readSession, record, type Session } from "@/lib/new-year-greeting";
import "./NewYearStage.css";

const root = "/images/new-year-2027";
const curtain = root + "/velvet-curtain.webp";
const digits = ["2", "0", "2", "7"];
const hangingStars = [1, 2, 3, 4, 5, 6];
function persist(s: Session) {
  try { sessionStorage.setItem(NEW_YEAR_KEY, JSON.stringify(s)); } catch { /* Memory still caps the mounted greeting. */ }
}
export default function NewYearStage({ onVisibility }: { onVisibility: (visible: boolean) => void }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const session = useRef<Session | null>(null);
  const greeting = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(false);
  const [entered, setEntered] = useState(false);
  const ticketYear = useRef<HTMLSpanElement>(null);
  const numberLine = useRef<HTMLDivElement>(null);
  const origins = useRef<DOMRect[]>([]);
  const [focusRestore, setFocusRestore] = useState(false);

  useEffect(() => {
    onVisibility(shown);
    return () => onVisibility(false);
  }, [shown, onVisibility]);
  useEffect(() => {
    if (shown || !isNewYear()) return;
    if (!session.current) {
      let raw: string | null = null;
      try { raw = sessionStorage.getItem(NEW_YEAR_KEY); } catch { /* Optional storage. */ }
      session.current = readSession(raw);
      persist(session.current);
    }
    if (session.current.shown >= MAX_SHOWS) return;
    let timer = 0, cancelled = false, recorded = false;
    const started = Date.now();
    const art = [curtain].map(src => {
      const img = new Image(); img.decoding = "async"; img.fetchPriority = "low"; img.src = src; return img;
    });
    const attempt = () => {
      window.clearTimeout(timer);
      const s = session.current, now = Date.now();
      if (cancelled || recorded || !s || !isNewYear(now) || s.shown >= MAX_SHOWS) return;
      const hero = anchor.current?.closest("[data-talentville-hero]");
      const bounds = hero?.getBoundingClientRect();
      const heroFocused = hero?.contains(document.activeElement) && document.activeElement?.matches(":focus-visible");
      const ready = art.every(img => img.complete && img.naturalWidth > 0);
      if (document.hidden || document.querySelector('[aria-label="Cookie preferences"]') || !bounds || bounds.top < -100 || bounds.top >= window.innerHeight / 2 || bounds.bottom < 300 ||
        heroFocused || (!ready && now - started < 4500)) {
        timer = window.setTimeout(attempt, 700); return;
      }
      if (!canShow(s, now)) {
        timer = window.setTimeout(attempt, Math.min(30_000, Math.max(50, s.nextAt - now))); return;
      }
      recorded = true;
      session.current = record(s, now);
      persist(session.current);
      setEntered(false);
      setShown(true);
    };
    timer = window.setTimeout(attempt, Math.min(1800, Math.max(0, session.current.nextAt - Date.now())));
    document.addEventListener("visibilitychange", attempt);
    window.addEventListener("focus", attempt);
    return () => { cancelled = true; window.clearTimeout(timer); document.removeEventListener("visibilitychange", attempt); window.removeEventListener("focus", attempt); };
  }, [shown]);
  function enter() {
    origins.current = Array.from(ticketYear.current?.children ?? []).map(el => el.getBoundingClientRect());
    setEntered(true);
  }
  useLayoutEffect(() => {
    if (!entered || !numberLine.current) return;
    Array.from(numberLine.current.children).forEach((child, i) => {
      const digit = child as HTMLElement;
      const source = origins.current[i];
      const target = digit.getBoundingClientRect();
      if (!source) return;
      digit.style.setProperty("--dx", `${source.x + source.width / 2 - (target.x + target.width / 2)}px`);
      digit.style.setProperty("--dy", `${source.y + source.height / 2 - (target.y + target.height / 2)}px`);
      digit.style.setProperty("--from-scale", String(Math.min(.9, source.width / Math.max(target.width, 1))));
    });
    numberLine.current.dataset.motionReady = "true";
    greeting.current?.focus({ preventScroll: true });
  }, [entered]);
  useEffect(() => {
    if (!shown && focusRestore) {
      anchor.current?.closest("[data-talentville-hero]")?.querySelector<HTMLElement>("[data-tal-hero-content] a")?.focus({ preventScroll: true });
      setFocusRestore(false);
    }
  }, [shown, focusRestore]);
  function dismiss() {
    if (!shown) return;
    if (session.current) { session.current = defer(session.current); persist(session.current); }
    setFocusRestore(true);
    setShown(false);
  }
  useEffect(() => {
    if (!shown) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && anchor.current?.closest("[data-talentville-hero]")?.contains(document.activeElement)) dismiss(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);
  return <>
    <span ref={anchor} hidden />
    {shown && <div className="tal-newyear-position container mx-auto px-4 md:px-8">
      <section data-talentville-new-year className={"tal-newyear-stage" + (entered ? " is-entered" : "")} aria-label="Talentville Africa New Year greeting">
        <div className="tal-stage-scene" aria-hidden="true">
          <div className="tal-gold-orbit tal-gold-orbit-one" />
          <div className="tal-gold-orbit tal-gold-orbit-two" />
          <div className="tal-stage-sweep" />
        </div>
        <div className="tal-curtain tal-curtain-left" aria-hidden="true" />
        <div className="tal-curtain tal-curtain-right" aria-hidden="true" />
        <div className="tal-hanging-stars" aria-hidden="true">
          {hangingStars.map(star => <span key={star} className={`tal-hanging-star tal-hanging-star-${star}`}><span /></span>)}
        </div>
        <div className="tal-ticket-cue" aria-hidden={entered || undefined}>
          <p className="tal-stage-eyebrow">Your invitation to a new year</p>
          <div className="tal-ticket-gold" aria-hidden="true">
            <div className="tal-ticket">
              <img src={logo} alt="" className="tal-ticket-logo" width={140} height={144} />
              <strong>THE TALENTVILLE</strong>
              <span className="tal-ticket-africa">A F R I C A</span>
              <span className="tal-ticket-admit">✦ &nbsp; ADMIT ONE &nbsp; ✦</span>
              <span ref={ticketYear} className="tal-ticket-year">{digits.map((digit, i) => <span key={i}>{digit}</span>)}</span>
              <span className="tal-ticket-barcode" />
              <span className="tal-ticket-small">A NEW CHAPTER · 01 JAN</span>
              <span className="tal-ticket-dedication">Here’s to a year of remarkable moments.</span>
            </div>
          </div>
          <button type="button" aria-label="Open 2027 invitation" className="tal-enter" disabled={entered} onClick={enter}>Open 2027 <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
        {entered && <div className="tal-grand-reveal">
          <div className="tal-brand-reveal"><img src={logo} alt="" width={140} height={144} /><span>THE TALENTVILLE<br/><small>A F R I C A</small></span></div>
          <div ref={numberLine} className="tal-number-line" aria-hidden="true">
            {digits.map((digit, i) => <span key={i} className="tal-reveal-digit" style={{ "--digit-i": i } as CSSProperties}>{digit}</span>)}
          </div>
          <div className="tal-stage-greeting">
            <h2 ref={greeting} tabIndex={-1} className="tal-stage-heading">Happy New Year</h2>
            <span className="sr-only tal-stage-year-label">Happy New Year 2027</span>
            <p className="tal-stage-message">Thank you for being part of our story. May 2027 bring new opportunities to celebrate talent, shape culture and tell stories that matter. Here’s to bold creative productions, unforgettable brand experiences and greater impact, together.</p>
            <p className="tal-stage-signature">With love, The Talentville Africa</p>
          </div>
        </div>}
        <button type="button" className="tal-stage-close" aria-label="Close Talentville New Year greeting" onClick={dismiss}><X size={22} aria-hidden="true" /></button>
      </section>
    </div>}
  </>;
}
