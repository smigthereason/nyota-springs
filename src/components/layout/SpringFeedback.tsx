"use client";

import { useEffect } from "react";

// One delegated listener covers buttons, keyboard activation and marked CTAs
// on every route, without wrapping links or changing their click handlers.
export default function SpringFeedback() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Map<HTMLElement, Animation>();
    const stop = () => { running.forEach(animation => animation.cancel()); running.clear(); };
    const click = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("button, input[type=submit], input[type=button], input[type=reset], [role=button], [data-spring]") : null;
      if (!target || reduced.matches || target.matches(":disabled, [aria-disabled=true], .menu-overlay__backdrop") || typeof target.animate !== "function") return;
      running.get(target)?.cancel();
      const animation = target.animate([
        { scale: "0.955", offset: 0 },
        { scale: "1.025", offset: .48 },
        { scale: "0.993", offset: .76 },
        { scale: "1", offset: 1 },
      ], { duration: 390, easing: "ease-out" });
      running.set(target, animation);
      const cleanup = () => { if (running.get(target) === animation) running.delete(target); };
      animation.onfinish = cleanup;
      animation.oncancel = cleanup;
    };
    document.addEventListener("click", click, true);
    reduced.addEventListener("change", stop);
    return () => { document.removeEventListener("click", click, true); reduced.removeEventListener("change", stop); stop(); };
  }, []);
  return null;
}
