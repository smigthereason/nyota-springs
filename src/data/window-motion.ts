// Keep the Welcome motion profile, with 25% less overscan and travel.
export const WINDOW_OVERSCAN = 1.4875;
export const WINDOW_SPEED = 0.375;
export const WINDOW_CENTER_ZONE = 64;

export function windowDistance(top: number, height: number, viewport: number) {
  return viewport / 2 - (top + height / 2);
}

export function windowShift(top: number, height: number, viewport: number, available: number) {
  const limit = Math.max(0, available);
  if (!limit) return 0;
  return Math.min(limit, Math.max(-limit, windowDistance(top, height, viewport) * WINDOW_SPEED));
}

export function centeredWindowShift(eased: number, target: number, distance: number, available: number) {
  const limit = Math.max(0, available);
  if (!limit || distance === 0) return 0;
  // Ease out the residual animation lag approaching the visible viewport centre.
  // Smoothstep has zero slope at both ends, avoiding an abrupt centre snap.
  const t = Math.min(1, Math.abs(distance) / WINDOW_CENTER_ZONE);
  const weight = t * t * (3 - 2 * t);
  const shift = target + (eased - target) * weight;
  return Math.min(limit, Math.max(-limit, shift));
}

export function easeWindowShift(current: number, target: number, elapsedMs: number) {
  // Match the Welcome section's original 16% interpolation at 60 Hz.
  const alpha = 1 - Math.pow(0.84, Math.max(0, Math.min(elapsedMs, 64)) / (1000 / 60));
  const next = current + (target - current) * alpha;
  return Math.abs(target - next) < 0.1 ? target : next;
}

/** Keep the largest safe parallax layer without requiring additional source pixels.
 * A one-CSS-pixel reserve absorbs integer layout rounding. If the unscaled
 * window already exceeds the source, return 1: only a better source can fix it.
 */
export function resolutionAwareOverscan(frameWidth: number, frameHeight: number, sourceWidth: number, sourceHeight: number, dpr: number) {
  if (![frameWidth, frameHeight, sourceWidth, sourceHeight, dpr].every(n => Number.isFinite(n) && n > 0)) return 1;
  if (frameWidth * dpr > sourceWidth) return 1;
  const safeHeight = Math.floor(sourceHeight / dpr) - 1;
  return Math.max(1, Math.min(WINDOW_OVERSCAN, safeHeight / frameHeight));
}
