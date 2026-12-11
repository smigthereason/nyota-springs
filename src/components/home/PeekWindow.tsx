"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import styles from "./PeekWindow.module.css";

type PeekWindowProps = {
  image?: string;
  className: string;
  label: string;
  /**
   * 0 = image moves with the window.
   * 1 = image behaves almost viewport-fixed.
   * Metroluxe is visually close to 0.5.
   */
  speed?: number;
  /**
   * Extra image height available for the reveal.
   * 1.65 means the image layer is 165% of the mask height.
   */
  overscan?: number;
  /**
   * Per-image focal point, e.g. "center 35%".
   */
  position?: string;
  /**
   * Optional layout styles for the outer mask.
   * Useful when the parallax window needs to fill an existing card.
   */
  style?: CSSProperties;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function PeekWindow({
  image,
  className,
  label,
  speed = 0.5,
  overscan = 1.65,
  position = "center center",
  style,
}: PeekWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frameElement = windowRef.current;
    const imageElement = imageRef.current;

    if (!frameElement || !imageElement) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let currentShift = 0;
    let targetShift = 0;
    let isAnimating = false;
    let inRange = true;

    const calculateTarget = () => {
      if (reducedMotion.matches || !inRange) {
        if (reducedMotion.matches) targetShift = 0;
        return;
      }

      const rect = frameElement.getBoundingClientRect();
      const frameHeight = rect.height;
      const viewportCenter = window.innerHeight / 2;
      const frameCenter = rect.top + frameHeight / 2;

      // This is the key effect:
      // the mask scrolls normally, but the photograph travels more slowly.
      // As the mask moves upward, the photograph moves downward inside it.
      const desiredShift = (viewportCenter - frameCenter) * speed;

      // Never expose an empty edge of the image.
      const maxShift = Math.max(0, ((overscan - 1) * frameHeight) / 2);
      targetShift = clamp(desiredShift, -maxShift, maxShift);
    };

    const animate = () => {
      if (!inRange && !reducedMotion.matches) { raf = 0; isAnimating = false; return; }
      // A light lerp gives the same smooth, slightly delayed parallax feeling
      // visible in the Metroluxe reference instead of snapping on every scroll tick.
      currentShift += (targetShift - currentShift) * 0.16;

      if (Math.abs(targetShift - currentShift) < 0.1) {
        currentShift = targetShift;
      }

      imageElement.style.setProperty("--peek-shift", `${currentShift}px`);

      if (Math.abs(targetShift - currentShift) >= 0.1) {
        raf = window.requestAnimationFrame(animate);
      } else {
        raf = 0;
        isAnimating = false;
      }
    };

    const requestUpdate = () => {
      if (!inRange && !reducedMotion.matches) return;
      calculateTarget();

      if (!isAnimating && Math.abs(targetShift - currentShift) >= 0.1) {
        isAnimating = true;
        raf = window.requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inRange = entry.isIntersecting;

        if (inRange) {
          requestUpdate();
        }
      },
      {
        rootMargin: "35% 0px 35% 0px",
        threshold: 0,
      },
    );

    observer.observe(frameElement);
    calculateTarget();
    currentShift = targetShift;
    imageElement.style.setProperty("--peek-shift", `${currentShift}px`);

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reducedMotion.addEventListener("change", requestUpdate);

    return () => {
      observer.disconnect();

      if (raf) {
        window.cancelAnimationFrame(raf);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reducedMotion.removeEventListener("change", requestUpdate);
    };
  }, [overscan, speed]);

  const safeOverscan = Math.max(1, overscan);

  const imageStyle = {
    "--peek-height": `${safeOverscan * 100}%`,
  } as CSSProperties;

  return (
    <div
      ref={windowRef}
      className={`${className} ${styles.window}`}
      role="img"
      aria-label={label}
      style={style}
    >
      <div ref={imageRef} className={styles.image} style={imageStyle} aria-hidden="true">
        {image && <img src={image} alt="" loading="lazy" decoding="async" style={{ objectPosition: position }} />}
      </div>
    </div>
  );
}
