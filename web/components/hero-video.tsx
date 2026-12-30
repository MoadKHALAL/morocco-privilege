"use client";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Silent looping background. Stays on the poster for reduced motion or data saver. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!calm && !saving) ref.current?.play().catch(() => {}); // the browser may refuse; the poster stays
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video ref={ref} className="absolute inset-0 -z-20 size-full object-cover" poster="/media/hero-loop-poster.webp"
        muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="/media/hero-loop.mp4" type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute right-4 bottom-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 bg-ink/60 text-white active:scale-95">
        {playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
      </button>
    </>
  );
}
