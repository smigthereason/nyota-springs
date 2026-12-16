"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import styles from "./PeekWindow.module.css";
import { WINDOW_OVERSCAN, windowDistance, windowShift, easeWindowShift, centeredWindowShift, resolutionAwareOverscan } from "@/data/window-motion";
import photoManifest from "@/data/responsive-photos.json";

type Photo = { width: number; height: number; variants: { width: number; src: string }[] };
const photos: Record<string, Photo> = photoManifest;

function photoFor(image?: string) {
  if (!image) return undefined;
  // An archived WordPress image is only selected if its exact path has a local manifest entry.
  const key = image.startsWith("https://nyotasprings.com/wp-content/uploads/")
    ? image.slice("https://nyotasprings.com".length) : image;
  return photos[key];
}

type PeekWindowProps = { image?: string; className: string; label: string; position?: string; style?: CSSProperties; prefetch?: boolean; qualityAware?: boolean };
type Entry = { frameElement: HTMLDivElement; imageElement: HTMLDivElement; qualityPhoto?: Pick<Photo, "width" | "height">; onNear: (width: number, height: number) => void; currentShift: number; targetShift: number; distance: number; limit: number; lastWritten: number; fresh: boolean };

// One observer, one scroll listener and one animation frame for the entire page.
// Read every active window before writing any transforms to avoid layout thrashing.
function createWindowScheduler() {
  const entries = new Map<Element, Entry>();
  const active = new Set<Entry>();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const viewport = window.visualViewport;
  let raf = 0, lastTime = 0;
  let dirty = true;
  const writeShift = (entry: Entry) => {
    const { imageElement, currentShift, targetShift, distance, limit } = entry;
    const displayedShift = centeredWindowShift(currentShift, targetShift, distance, limit);
    if (displayedShift !== entry.lastWritten) {
      imageElement.style.setProperty("--peek-shift", `${displayedShift}px`);
      entry.lastWritten = displayedShift;
    }
  };
  const tick = (time: number) => {
    raf = 0;
    if (document.hidden || !active.size) { lastTime = 0; return; }
    if (dirty) {
      const height = viewport?.height ?? window.innerHeight;
      const offset = viewport?.offsetTop ?? 0;
      // Measure the opted-in windows before changing any layer geometry.
      // Only write the height when the pixel budget actually changes.
      const adjustments: { entry: Entry; height: string }[] = [];
      for (const entry of active) {
        const photo = entry.qualityPhoto;
        if (!photo) continue;
        const ratio = resolutionAwareOverscan(entry.frameElement.clientWidth, entry.frameElement.clientHeight, photo.width, photo.height, window.devicePixelRatio);
        const height = `${ratio * 100}%`;
        if (entry.imageElement.style.getPropertyValue("--peek-height") !== height) adjustments.push({ entry, height });
      }
      for (const { entry, height } of adjustments) {
        entry.imageElement.style.setProperty("--peek-height", height);
      }
      // Read the resulting geometry before writing the scroll transforms.
      for (const entry of active) {
        const { frameElement, imageElement } = entry;
        const rect = frameElement.getBoundingClientRect();
        entry.limit = Math.max(0, (imageElement.offsetHeight - frameElement.clientHeight) / 2 - 1);
        entry.distance = reducedMotion.matches ? 0 : windowDistance(rect.top - offset, rect.height, height);
        entry.targetShift = reducedMotion.matches ? 0 : windowShift(rect.top - offset, rect.height, height, entry.limit);
        if (entry.fresh || reducedMotion.matches) { entry.currentShift = entry.targetShift; entry.fresh = false; }
        entry.onNear(frameElement.clientWidth, imageElement.offsetHeight);
      }
      dirty = false;
    }
    const elapsed = lastTime ? time - lastTime : 1000 / 60;
    lastTime = time;
    let moving = false;
    for (const entry of active) {
      entry.currentShift = Math.min(entry.limit, Math.max(-entry.limit, easeWindowShift(entry.currentShift, entry.targetShift, elapsed)));
      writeShift(entry);
      moving ||= Math.abs(entry.targetShift - entry.currentShift) >= .1;
    }
    if (moving) raf = window.requestAnimationFrame(tick);
    else lastTime = 0;
  };
  const requestUpdate = () => {
    dirty = true;
    if (!raf && active.size && !document.hidden) raf = window.requestAnimationFrame(tick);
  };
  const stopFrame = () => { if (raf) window.cancelAnimationFrame(raf); raf = 0; lastTime = 0; };
  const onVisibility = () => { if (document.hidden) stopFrame(); else requestUpdate(); };
  const setNear = (entry: Entry, near: boolean) => {
    if (near) { entry.fresh = !active.has(entry); active.add(entry); }
    else { active.delete(entry); entry.fresh = true; }
    // Keep GPU layers only near the viewport, rather than promoting every photograph.
    entry.frameElement.dataset.peekActive = String(near && !reducedMotion.matches);
    if (!active.size) stopFrame();
  };
  const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(changes => {
    for (const change of changes) {
      const entry = entries.get(change.target);
      if (entry) setNear(entry, change.isIntersecting);
    }
    requestUpdate();
  }, { rootMargin: "250px 150px", threshold: 0 }) : null;
  const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(requestUpdate) : null;
  const onMotion = () => { for (const entry of active) entry.frameElement.dataset.peekActive = String(!reducedMotion.matches); requestUpdate(); };
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  viewport?.addEventListener("resize", requestUpdate);
  viewport?.addEventListener("scroll", requestUpdate);
  reducedMotion.addEventListener("change", onMotion);
  document.addEventListener("visibilitychange", onVisibility);
  return {
    add(entry: Entry) {
      entries.set(entry.frameElement, entry);
      resizeObserver?.observe(entry.frameElement);
      if (observer) observer.observe(entry.frameElement);
      else { setNear(entry, true); requestUpdate(); }
    },
    remove(entry: Entry) {
      observer?.unobserve(entry.frameElement);
      resizeObserver?.unobserve(entry.frameElement);
      active.delete(entry);
      entries.delete(entry.frameElement);
      if (!active.size) stopFrame();
      return entries.size;
    },
    destroy() {
      stopFrame(); observer?.disconnect(); resizeObserver?.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      viewport?.removeEventListener("resize", requestUpdate);
      viewport?.removeEventListener("scroll", requestUpdate);
      reducedMotion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
let scheduler: ReturnType<typeof createWindowScheduler> | undefined;

export default function PeekWindow({ image, className, label, position = "center center", style, prefetch = false, qualityAware = false }: PeekWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const photo = photoFor(image);
  // Enable the pixel budget on the Homepage, The Camp, Experiences, Conservation, Journal and Gallery; other routes remain opt-in.
  const pathname = usePathname();
  const routeQuality = pathname === "/" || pathname === "/the-camp" || pathname === "/experiences" || pathname === "/conservation" || pathname === "/journal" || pathname === "/gallery";
  const [loadedDimensions, setLoadedDimensions] = useState<{ image?: string; width: number; height: number } | null>(null);
  const [sizes, setSizes] = useState<string | null>(null);
  useEffect(() => {
    const frameElement = windowRef.current, imageElement = imageRef.current;
    if (!frameElement || !imageElement) return;
    let previousSize = "";
    const entry: Entry = {
      qualityPhoto: qualityAware ? photo : undefined,
      frameElement, imageElement, currentShift: 0, targetShift: 0, distance: 0, limit: 0, lastWritten: NaN, fresh: true,
      onNear(width, height) {
        if (!width || !height) return;
        // Account for object-fit:cover, including the taller parallax image layer.
        const coveredWidth = photo ? Math.max(width, height * photo.width / photo.height) : width;
        const next = `${Math.ceil(coveredWidth / 32) * 32}px`;
        if (next !== previousSize) { previousSize = next; setSizes(next); }
      },
    };
    // Legacy and externally configured route images may not be in the manifest.
    // A plain img (no srcset) reports its decoded intrinsic dimensions on load.
    if (routeQuality) {
      entry.qualityPhoto = photo ?? (loadedDimensions?.image === image ? loadedDimensions ?? undefined : undefined);
      if (!entry.qualityPhoto) imageElement.style.setProperty("--peek-height", "100%");
    }
    const manager = scheduler ??= createWindowScheduler();
    manager.add(entry);
    return () => { if (!manager.remove(entry)) { manager.destroy(); if (scheduler === manager) scheduler = undefined; } };
  }, [photo, qualityAware, routeQuality, image, loadedDimensions]);

  // The carousel prefetches both groups when the rail approaches, so the infinite
  // loop never has to wait for each horizontally clipped card to enter view.
  useEffect(() => {
    if (!prefetch || !windowRef.current || !imageRef.current) return;
    const frame = windowRef.current, layer = imageRef.current;
    const measure = () => {
      if (!frame.clientWidth || !layer.offsetHeight) return;
      const width = photo ? Math.max(frame.clientWidth, layer.offsetHeight * photo.width / photo.height) : frame.clientWidth;
      setSizes(`${Math.ceil(width / 32) * 32}px`);
    };
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(frame);
    return () => observer?.disconnect();
  }, [prefetch, photo]);

  const imageStyle = { "--peek-height": (qualityAware || routeQuality) ? "100%" : `${WINDOW_OVERSCAN * 100}%` } as CSSProperties;
  // Quality restoration: serve the exact approved source, not a recompressed
  // responsive derivative. Keep archived WordPress paths local when indexed.
  const src = photo && image?.startsWith("https://nyotasprings.com/wp-content/uploads/")
    ? image.slice("https://nyotasprings.com".length) : image;
  return (
    <div ref={windowRef} className={`${className} ${styles.window}`} role="img" aria-label={label} style={style}>
      <div ref={imageRef} className={styles.image} style={imageStyle} aria-hidden="true">
        {src && sizes && <img src={src} alt="" loading={prefetch ? "eager" : "lazy"} decoding="async" onLoad={({ currentTarget }) => {
          if (!routeQuality || photo || !currentTarget.naturalWidth || !currentTarget.naturalHeight) return;
          const width = currentTarget.naturalWidth, height = currentTarget.naturalHeight;
          setLoadedDimensions(previous => previous && previous.image === image && previous.width === width && previous.height === height
            ? previous : { image, width, height });
        }} style={{ objectPosition: position }} />}
        {src && <noscript><img src={src} alt="" loading="lazy" style={{ objectPosition: position }} /></noscript>}
      </div>
    </div>
  );
}
