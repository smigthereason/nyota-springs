// Time-based easing is consistent on 60 Hz and 120 Hz displays.
export const SCROLL_TIME_CONSTANT = 155;
export const clampScroll = (value: number, max: number) => Math.max(0, Math.min(max, value));
export function wheelDistance(delta: number, mode: number, viewport: number) {
  const pixels = delta * (mode === 1 ? 16 : mode === 2 ? viewport : 1);
  return Math.max(-viewport * .55, Math.min(viewport * .55, pixels * .64));
}
export function nextScrollTarget(current: number, target: number, step: number, viewport: number, max: number) {
  // Cap queued motion so rapid trackpad flicks cannot fling several pages ahead.
  return clampScroll(Math.max(current - viewport * .85, Math.min(current + viewport * .85, target + step)), max);
}
export function easeScroll(current: number, target: number, elapsed: number) {
  const remaining = target - current;
  if (Math.abs(remaining) <= 1) return target;
  return current + remaining * (1 - Math.exp(-Math.max(1, Math.min(elapsed, 50)) / SCROLL_TIME_CONSTANT));
}
