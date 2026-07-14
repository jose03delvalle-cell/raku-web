"use client";

import { createElement, type Ref, type ReactNode } from "react";
import { useScrollTracker } from "./useScrollTracker";
import { DISTANCE, SCROLL_FADE_SHRINK } from "./tokens";
import type { RevealTag } from "./types";

type ScrollFadeProps = {
  children: ReactNode;
  as?: RevealTag;
  distance?: number;
  minOpacity?: number;
  scaleTo?: number;
  className?: string;
};

// 0 while the element still spans the full viewport from its top edge, 1
// once that top edge has scrolled a full viewport-height past the top.
// Unlike Parallax's `sweep`, this is anchored to the top rather than
// symmetric — it models "receding as you scroll through it", which is
// what a hero dissolving into the section beneath it needs.
function scrolledPast(rect: DOMRect, viewportHeight: number) {
  return Math.min(Math.max(-rect.top / viewportHeight, 0), 1);
}

/**
 * Fades, lifts and gently shrinks `children` as the user scrolls past it
 * — used for full-viewport content (the Hero) that should dissolve into
 * what follows rather than simply scroll off screen. The generous
 * top-expanded `rootMargin` keeps the scroll listener alive until the
 * element has fully scrolled away, not just until it leaves the viewport.
 */
export default function ScrollFade({
  children,
  as = "div",
  distance = DISTANCE.lg,
  minOpacity = 0,
  scaleTo = SCROLL_FADE_SHRINK,
  className = "",
}: ScrollFadeProps) {
  const ref = useScrollTracker<HTMLElement>({
    compute: scrolledPast,
    onUpdate(progress) {
      const node = ref.current;
      if (!node) return;
      const opacity = 1 - progress * (1 - minOpacity);
      const translateY = progress * distance;
      const scale = 1 - progress * (1 - scaleTo);
      node.style.opacity = opacity.toFixed(3);
      node.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
    },
    onActiveChange(active) {
      const node = ref.current;
      if (node) node.style.willChange = active ? "opacity, transform" : "auto";
    },
    rootMargin: "100% 0px 0px 0px",
  });

  return createElement(as, { ref: ref as Ref<Element>, className }, children);
}
