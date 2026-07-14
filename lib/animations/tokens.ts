export const EASE = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

export const DURATION = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
} as const;

export const DISTANCE = {
  sm: 12,
  base: 24,
  lg: 48,
} as const;

export const SCALE_FROM = 0.94;

export const STAGGER_STEP = 0.12;

/** Max translateY (px) applied by `Parallax` at the extremes of its sweep. */
export const PARALLAX = {
  sm: 16,
  base: 32,
  lg: 56,
} as const;

/** How far `ScrollFade` shrinks its content by the time it has fully receded. */
export const SCROLL_FADE_SHRINK = 0.96;
