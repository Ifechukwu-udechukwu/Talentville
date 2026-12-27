import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import "./performance-phones.css";

type Performance = { title: string; subtitle: string; video: string };

export function PerformancePhones({ performances }: { performances: Performance[] }) {
  const track = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(() => {
    const reducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const connection = typeof navigator === "undefined" ? undefined : (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return !reducedMotion && !connection?.saveData;
  });
  const [soundOn, setSoundOn] = useState(false);
  const count = performances.length;
  const active = count ? selected % count : 0;
  useEffect(() => {
    const stage = track.current;
    if (!stage) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const updatePlayback = () => {
      timers.forEach(clearTimeout);
      timers = [];
      const rect = stage.getBoundingClientRect();
      const inView = document.visibilityState !== "hidden" && rect.top < window.innerHeight && rect.bottom > 0 && rect.width > 0;
      const clips = [...stage.querySelectorAll("video")];
      const featured = stage.querySelector<HTMLVideoElement>(".is-featured video");
      const ordered = featured ? [featured, ...clips.filter(video => video !== featured)] : clips;
      let delay = 0;
      ordered.forEach(video => {
        const visible = playing && inView && video.getClientRects().length > 0;
        if (!visible) {
          video.autoplay = false;
          if (!video.paused) video.pause();
        } else {
          const start = () => {
            video.autoplay = true;
            if (video.paused) void video.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
          };
          if (delay === 0 || !video.paused) start();
          else timers.push(setTimeout(start, delay));
          delay += 250;
        }
      });
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(updatePlayback);
    observer?.observe(stage);
    updatePlayback();
    window.addEventListener("resize", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      timers.forEach(clearTimeout);
      observer?.disconnect();
      window.removeEventListener("resize", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, [active, count, playing]);

  function select(index: number) {
    if (!count) return;
    track.current?.querySelectorAll("video").forEach(video => { video.muted = true; });
    setSoundOn(false);
    setSelected((index + count) % count);
  }
  function toggleSound() {
    const video = track.current?.querySelector<HTMLVideoElement>(".is-featured video");
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 1;
    setSoundOn(!video.muted && video.volume > 0);
  }
  if (!count) return null;
  return <section className="performance-phones-section" aria-labelledby="performance-phones-heading">
    <div className="container mx-auto px-4 md:px-8">
      <div className="performance-phones-header">
        <div>
          <div className="editorial-divider mb-5" />
          <p className="text-xs font-semibold tracking-[0.32em] uppercase text-gold mb-3">Selected Performances</p>
          <h2 id="performance-phones-heading" className="text-4xl md:text-5xl font-display font-bold">Songs &amp; live <span className="italic font-normal">performances.</span></h2>
          <p className="text-muted-foreground mt-3 text-sm">Videos play on mute by default. Bring any phone forward and turn on sound to enjoy the full performance.</p>
        </div>
      </div>
      <div className="performance-phones-carousel" role="group" aria-roledescription="carousel" aria-label="Performance videos"
        onKeyDown={event => {
          if (event.target instanceof HTMLVideoElement || event.target instanceof HTMLButtonElement || count < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            select(active + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}>
        <div className="performance-phones-track" ref={track} tabIndex={0}
          onTouchStart={event => { touchStart.current = event.target instanceof HTMLVideoElement ? null : event.touches[0].clientX; }}
          onTouchEnd={event => {
            if (touchStart.current !== null && count > 1) {
              const delta = event.changedTouches[0].clientX - touchStart.current;
              if (Math.abs(delta) > 45) select(active + (delta < 0 ? 1 : -1));
            }
            touchStart.current = null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}>
          {performances.map((show, index) => {
            const distance = (index - active + count) % count;
            const depth = Math.min(distance, count - distance);
            const position = depth === 0 ? "featured" : depth > 2 ? "hidden" : distance <= count / 2 ? "next" : "previous";
            const featured = position === "featured";
            return <article key={show.video} className={`performance-phone-card is-${position} depth-${depth}`} hidden={position === "hidden"} aria-hidden={position === "hidden" || undefined}>
              <div className="performance-phone-frame">
                <div className="performance-phone-camera" aria-hidden="true"><i /></div>
                <div className="performance-phone-screen">
                  <video controls={featured} muted loop preload="none" playsInline tabIndex={featured ? 0 : -1} aria-hidden={!featured || undefined} poster={`/videos/posters/${show.video.split("/").pop()?.replace(/\.mp4$/i,".webp")}`} aria-label={show.title} onVolumeChange={event => { const video = event.currentTarget; if (!featured && !video.muted) video.muted = true; if (featured) setSoundOn(!video.muted && video.volume > 0); }}>
                    <source src={show.video} type="video/mp4" />
                  </video>
                </div>
                <div className="performance-phone-home" aria-hidden="true" />
                {!featured && position !== "hidden" && <button type="button" className="performance-phone-select" aria-label={`Feature ${show.title}`} onClick={() => select(index)}><span aria-hidden="true">▶</span></button>}
              </div>
            </article>;
          })}
        </div>
        <div className="performance-phone-caption" aria-live="polite">
          <h3>{performances[active].title}</h3><p>{performances[active].subtitle}</p>
        </div>
        {count > 1 && <div className="performance-phones-controls">
          <button type="button" onClick={() => select(active - 1)} aria-label="Previous performance"><ChevronLeft size={22} /></button>
          <span className="performance-phone-count">{active + 1} / {count}</span>
          <button type="button" onClick={() => select(active + 1)} aria-label="Next performance"><ChevronRight size={22} /></button>
        </div>}
        <div className="performance-playback-controls">
          <button type="button" onClick={toggleSound} aria-pressed={soundOn}>{soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />} {soundOn ? "Mute sound" : "Turn on sound"}</button>
          <button type="button" onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={16} /> : <Play size={16} />} {playing ? "Pause videos" : "Play videos"}</button>
        </div>
      </div>
    </div>
  </section>;
}
