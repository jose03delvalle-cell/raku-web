"use client";

import { createElement, type Ref, type ReactNode } from "react";
import { useScrollTracker } from "./useScrollTracker";
import { PARALLAX } from "./tokens";
import type { RevealTag } from "./types";

type ParallaxProps = {
  children: ReactNode;
  as?: RevealTag;
  /** Max translateY (px) at either extreme of the sweep. */
  distance?: number;
  className?: string;
};

// 0 when the element's top edge touches the viewport bottom, 1 when its
// bottom edge touches the viewport top — a full sweep through the screen.
// 0.5 (centered in the viewport) is treated as the resting position, so
// the drift reads as "settling into place" rather than an unexplained
// constant offset.
function sweep(rect: DOMRect, viewportHeight: number) {
  const total = viewportHeight + rect.height;
  const swept = viewportHeight - rect.top;
  return Math.min(Math.max(swept / total, 0), 1);
}

/**
 * Wraps `children` in an element that drifts a few pixels vertically,
 * slower or faster than the page scroll, as it passes through the
 * viewport — the classic parallax depth cue. Kept deliberately subtle:
 * callers should pass a small `distance` (see `PARALLAX` tokens).
 */
export default function Parallax({
  children,
  as = "div",
  distance = PARALLAX.base,
  className = "",
}: ParallaxProps) {
  const ref = useScrollTracker<HTMLElement>({
    compute: sweep,
    onUpdate(progress) {
      const node = ref.current;
      if (!node) return;
      const offset = (0.5 - progress) * distance;
      node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    },
    onActiveChange(active) {
      const node = ref.current;
      if (node) node.style.willChange = active ? "transform" : "auto";
    },
  });

  return createElement(as, { ref: ref as Ref<Element>, className }, children);
}
