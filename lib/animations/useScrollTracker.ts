"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

type UseScrollTrackerOptions = {
  /** Receives the freshly computed progress value on every rAF tick. */
  onUpdate: (progress: number) => void;
  /** Derives a 0..1 progress value from the element's current geometry. */
  compute: (rect: DOMRect, viewportHeight: number) => number;
  /** Toggled when the IntersectionObserver gate starts/stops the scroll
   * listener — lets callers scope `will-change` to only while it matters. */
  onActiveChange?: (active: boolean) => void;
  rootMargin?: string;
};

/**
 * Shared plumbing for every scroll-linked effect in the animation system
 * (`Parallax`, `ScrollFade`): a generous IntersectionObserver gates the
 * work so the scroll listener only exists while the element is near the
 * viewport, updates are rAF-throttled, and results are written straight to
 * `onUpdate` rather than React state — callers apply them to
 * `element.style` directly, so scrolling never triggers a re-render.
 */
export function useScrollTracker<T extends HTMLElement>({
  onUpdate,
  compute,
  onActiveChange,
  rootMargin = "25% 0px 25% 0px",
}: UseScrollTrackerOptions) {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();

  // Refs so the effect below never needs these in its dependency array —
  // it always calls the latest version without tearing down and
  // re-creating the IntersectionObserver on every render. Synced in an
  // effect (not during render) since refs must not be written while
  // rendering; this still runs before any scroll/rAF callback can fire.
  const onUpdateRef = useRef(onUpdate);
  const computeRef = useRef(compute);
  const onActiveChangeRef = useRef(onActiveChange);
  useEffect(() => {
    onUpdateRef.current = onUpdate;
    computeRef.current = compute;
    onActiveChangeRef.current = onActiveChange;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    if (typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    let listening = false;

    const update = () => {
      frame = 0;
      onUpdateRef.current(computeRef.current(node.getBoundingClientRect(), window.innerHeight));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const start = () => {
      if (listening) return;
      listening = true;
      onActiveChangeRef.current?.(true);
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      onActiveChangeRef.current?.(false);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [reduced, rootMargin]);

  return ref;
}
