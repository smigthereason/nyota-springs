"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import PeekWindow from "./PeekWindow";
import styles from "./SocialFooter.module.css";

type Post = { image: string; url: string };
const rotations = ["-7deg", "-3deg", "5deg", "-4deg", "7deg"];

export default function InstagramCarousel({ posts }: { posts: Post[] }) {
  const [paused, setPaused] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => {
    if (!rail.current) return;
    if (typeof IntersectionObserver === "undefined") { setInView(true); setHasEntered(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      setInView(Boolean(entry?.isIntersecting));
      if (entry?.isIntersecting) setHasEntered(true);
    }, { rootMargin: "500px 0px" });
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);
  const toggle = () => { if (paused && rail.current) rail.current.scrollLeft = 0; setPaused(!paused); };
  return <>
    <div className={styles.carouselControls}>
      <button type="button" aria-pressed={paused} onClick={toggle}>{paused ? "Resume carousel" : "Pause carousel"}</button>
    </div>
    <div ref={rail} className={styles.instagramRail} data-paused={paused} data-in-view={inView} aria-label="Nyota Springs Instagram preview">
      <div className={styles.instagramTrack}>
        {[false,true].map(duplicate => <div className={`${styles.instagramGroup} ${duplicate ? styles.instagramDuplicate : ""}`} key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {posts.map((post,index) => <a href={post.url} target="_blank" rel="noreferrer" className={styles.instagramCard} key={index} tabIndex={duplicate ? -1 : undefined} aria-label={`Open Nyota Springs Instagram post ${index+1}`} style={{"--social-rotation":rotations[index%rotations.length],"--social-index":index} as CSSProperties}>
            <PeekWindow className={styles.instagramImage} image={post.image} label="Nyota Springs gallery photograph" prefetch={hasEntered} />
            <span className={styles.instagramOverlay} aria-hidden="true"><svg className={styles.instagramOverlayIcon} viewBox="0 0 24 24" fill="none"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.8" r="1" fill="currentColor"/></svg></span>
          </a>)}
        </div>)}
      </div>
    </div>
  </>;
}
