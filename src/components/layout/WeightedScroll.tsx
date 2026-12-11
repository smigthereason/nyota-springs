"use client";

import { useEffect } from "react";

/** Ease large mouse-wheel steps only. Preserve native touch, trackpad micro-scroll,
 * keyboard, nested scroll areas and browser zoom. Never intercept reduced motion. */
export default function WeightedScroll() {
  useEffect(() => {
    const eligible = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let target = 0;
    const cancel = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const animate = () => {
      const current = window.scrollY;
      target = Math.max(0, Math.min(target, maxScroll()));
      const distance = target - current;
      if (Math.abs(distance) < 1) { window.scrollTo({ top: target, behavior: "instant" }); frame = 0; return; }
      window.scrollTo({ top: current + distance * 0.14, behavior: "instant" });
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
      // Small pixel deltas are usually precision trackpad gestures: keep them native.
      if (event.deltaMode === 0 && Math.abs(event.deltaY) < 80) { cancel(); return; }
      if (getComputedStyle(document.body).overflowY === "hidden") { cancel(); return; }
      const amount = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      const step = Math.max(-window.innerHeight * .8, Math.min(window.innerHeight * .8, amount * .78));
      event.preventDefault();
      target = Math.max(0, Math.min(maxScroll(), (frame ? target : window.scrollY) + step));
      if (!frame) frame = requestAnimationFrame(animate);
    };
    window.addEventListener("wheel", onWheel, { passive:false });
    window.addEventListener("keydown", cancel);
    window.addEventListener("pointerdown", cancel);
    window.addEventListener("touchstart", cancel, { passive:true });
    window.addEventListener("resize", cancel);
    eligible.addEventListener("change", cancel);
    return () => { cancel(); window.removeEventListener("wheel",onWheel); window.removeEventListener("keydown",cancel); window.removeEventListener("pointerdown",cancel); window.removeEventListener("touchstart",cancel); window.removeEventListener("resize",cancel); eligible.removeEventListener("change",cancel); };
  }, []);
  return null;
}
