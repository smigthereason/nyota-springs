"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";
import heroFilms from "@/data/hero-films.json";

export type HeroFilm = { video: string; poster: string };
const galleryOrigin = "https://gallery.nyotasprings.com";

// The still frame is always present. Do not autoplay before checking motion preferences.
export default function HeroVideo({ film: suppliedFilm, className }: { film: HeroFilm; className: string }) {
  // Keep a working film even if a caller supplies no configuration at runtime.
  const film = suppliedFilm?.video && suppliedFilm?.poster ? suppliedFilm : heroFilms.home;
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [visible, setVisible] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [remote, setRemote] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const source = remote ? galleryOrigin + film.video : film.video;
  const requested = (choice ?? !reducedMotion) && !failed && !blocked;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setDocumentVisible(!document.hidden);
    updatePreference();
    updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = typeof IntersectionObserver !== "undefined" && root.current
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
      : null;
    if (observer && root.current) observer.observe(root.current);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!requested || !visible || !documentVisible) {
      video.pause();
      return;
    }
    let cancelled = false;
    video.muted = true;
    video.play().catch((error: unknown) => {
      if (!cancelled && !video.error && !(error instanceof DOMException && error.name === "AbortError")) setBlocked(true);
    });
    return () => { cancelled = true; video.pause(); };
  }, [requested, visible, documentVisible, source]);

  function handleError() {
    setHasFrame(false);
    if (!remote) setRemote(true);
    else setFailed(true);
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (requested) {
      setChoice(false);
      video.pause();
      return;
    }
    setChoice(true);
    setBlocked(false);
    if (failed) {
      setFailed(false);
      video.load();
    }
    // Call play in the click event so Safari can recognize the user gesture.
    video.muted = true;
    video.play().catch((error: unknown) => {
      if (!video.error && !(error instanceof DOMException && error.name === "AbortError")) setBlocked(true);
    });
  }

  return <>
    <div ref={root} className={`${className} ${styles.media}`} aria-hidden="true"
      style={{ backgroundImage: `url("${film.poster}")` }}>
      <video key={source} ref={videoRef} src={source} poster={film.poster}
        muted loop playsInline preload="none" disablePictureInPicture
        className={`${styles.video} ${hasFrame ? styles.ready : ""}`}
        onPlaying={() => { setHasFrame(true); setBlocked(false); }}
        onError={handleError} />
    </div>
    <button type="button" className={styles.control} onClick={togglePlayback}>
      <span aria-hidden="true">{requested ? "Ⅱ" : "▶"}</span>
      {requested ? "Pause film" : failed ? "Retry film" : "Play film"}
    </button>
  </>;
}
