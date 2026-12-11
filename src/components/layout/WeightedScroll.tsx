"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { clampScroll, easeScroll, nextScrollTarget, wheelDistance } from "@/data/weighted-scroll";

/** Ease mouse-wheel AND precision trackpad input on every route. Keep native
 * touch, keyboard, zoom, nested scrollers and reduced-motion navigation. */
export default function WeightedScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const eligible = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let target = 0;
    let position = 0;
    let lastWritten = 0;
    let previousTime = 0;
    const cancel = () => { if (frame) cancelAnimationFrame(frame); frame = 0; previousTime = 0; };
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const animate = (time: number) => {
      // An external scroll (anchor, scrollbar, browser restoration) wins.
      if (Math.abs(window.scrollY - lastWritten) > 2) { cancel(); return; }
      target = clampScroll(target, maxScroll());
      position = easeScroll(clampScroll(position, maxScroll()), target, previousTime ? time - previousTime : 16.7);
      previousTime = time;
      window.scrollTo({ top: position, behavior: "instant" });
      lastWritten = window.scrollY;
      if (position === target) { frame = 0; previousTime = 0; return; }
      frame = requestAnimationFrame(animate);
    };
    const onWheel = (event: WheelEvent) => {
      if (!eligible.matches || event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) { cancel(); return; }
      const origin = event.target instanceof Element ? event.target : null;
      if (origin?.closest("input,textarea,select,[contenteditable],dialog,[role=dialog]")) { cancel(); return; }
      for (let node = origin; node && node !== document.body; node = node.parentElement) {
        const style = getComputedStyle(node);
        if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1) { cancel(); return; }
      }
      if (getComputedStyle(document.body).overflowY === "hidden") { cancel(); return; }
      const current = window.scrollY;
      const max = maxScroll();
      if (!max) { cancel(); return; }
      const step = wheelDistance(event.deltaY, event.deltaMode, window.innerHeight);
      if (!frame) { position = current; lastWritten = current; target = current; }
      // Reverse direction immediately rather than fighting a previous fling.
      if (Math.sign(step) !== Math.sign(target - current)) target = current;
      event.preventDefault();
      target = nextScrollTarget(current, target, step, window.innerHeight, max);
      if (!frame) frame = requestAnimationFrame(animate);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    const cancelEvents = ["keydown", "pointerdown", "touchstart", "resize", "hashchange", "popstate", "blur", "pagehide"] as const;
    for (const event of cancelEvents) window.addEventListener(event, cancel, { passive: true });
    document.addEventListener("visibilitychange", cancel);
    eligible.addEventListener("change", cancel);
    return () => {
      cancel();
      window.removeEventListener("wheel", onWheel);
      for (const event of cancelEvents) window.removeEventListener(event, cancel);
      document.removeEventListener("visibilitychange", cancel);
      eligible.removeEventListener("change", cancel);
    };
  }, [pathname]);
  return null;
}
