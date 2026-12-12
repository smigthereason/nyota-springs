"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";
import heroFilms from "@/data/hero-films.json";

export type HeroFilm = { video: string; poster: string; mobileVideo?: string };
const galleryOrigin = "https://gallery.nyotasprings.com";

// Keep the server-rendered poster visible until the first video frame arrives.
export default function HeroVideo({ film: suppliedFilm, className, defer = false }: { film: HeroFilm; className: string; defer?: boolean }) {
  const film = suppliedFilm?.video && suppliedFilm?.poster ? suppliedFilm : heroFilms.home;
  return <FilmPlayer key={film.video + film.poster + defer} film={film} className={className} defer={defer} />;
}

function FilmPlayer({ film, className, defer }: { film: HeroFilm; className: string; defer: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);

  useEffect(() => {
    // Choose a single source before mounting the video, avoiding duplicate downloads.
    const activate = () => setSource(previous => previous ?? (
      window.matchMedia("(max-width: 767px)").matches && film.mobileVideo ? film.mobileVideo : film.video
    ));
    if (!defer || !root.current || typeof IntersectionObserver === "undefined") {
      activate();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { observer.disconnect(); activate(); }
    }, { rootMargin: "300px 0px", threshold: 0 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [defer, film.video, film.mobileVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed || !source) return;
    video.muted = true;
    // No app-controlled pausing: once activated, films autoplay and loop.
    const retry = () => {
      if (video.paused && !document.hidden) video.play().catch(() => {});
    };
    retry();
    window.addEventListener("pointerdown", retry, { passive: true });
    window.addEventListener("keydown", retry);
    document.addEventListener("visibilitychange", retry);
    const observer = typeof IntersectionObserver !== "undefined" && root.current
      ? new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) retry(); })
      : null;
    if (observer && root.current) observer.observe(root.current);
    return () => {
      observer?.disconnect();
      window.removeEventListener("pointerdown", retry);
      window.removeEventListener("keydown", retry);
      document.removeEventListener("visibilitychange", retry);
    };
  }, [failed, source]);

  function handleError() {
    setHasFrame(false);
    if (source === film.mobileVideo) setSource(film.video);
    else if (source === film.video && film.video.startsWith("/")) setSource(galleryOrigin + film.video);
    else setFailed(true);
  }

  return (
    <div ref={root} className={`${className} ${styles.media}`} aria-hidden="true"
      style={{ backgroundImage: `url("${film.poster}")` }}>
      {source && !failed && <video key={source} ref={videoRef} src={source} poster={film.poster}
        muted loop playsInline autoPlay preload="none" disablePictureInPicture
        className={`${styles.video} ${hasFrame ? styles.ready : ""}`}
        onPlaying={() => setHasFrame(true)}
        onError={handleError} />}
    </div>
  );
}
