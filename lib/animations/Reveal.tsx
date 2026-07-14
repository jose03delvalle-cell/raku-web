"use client";

import { createElement, useState, type CSSProperties, type Ref, type ReactNode } from "react";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";
import { DURATION, DISTANCE, EASE, SCALE_FROM } from "./tokens";
import type { AnimationName, RevealTag } from "./types";
import styles from "./animations.module.css";

const ANIMATION_CLASS: Record<AnimationName, string> = {
  "fade-up": styles.fadeUp,
  "fade-in": styles.fadeIn,
  "fade-left": styles.fadeLeft,
  "fade-right": styles.fadeRight,
  "scale-in": styles.scaleIn,
};

type RevealProps = {
  children: ReactNode;
  as?: RevealTag;
  animation?: AnimationName;
  delay?: number;
  duration?: number;
  distance?: number;
  scaleFrom?: number;
  easing?: string;
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
  className?: string;
};

export default function Reveal({
  children,
  as = "div",
  animation = "fade-up",
  delay = 0,
  duration = DURATION.base,
  distance = DISTANCE.base,
  scaleFrom = SCALE_FROM,
  easing = EASE.out,
  once = true,
  threshold = 0.2,
  rootMargin = "0px 0px -10% 0px",
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>({ threshold, rootMargin, once });
  const [hasFinished, setHasFinished] = useState(false);

  const showFinal = prefersReducedMotion || (once && hasFinished);
  const isAnimating = !showFinal && inView;
  const animationClass = ANIMATION_CLASS[animation];

  const stateClassName = showFinal
    ? styles.done
    : isAnimating
      ? `${animationClass} ${styles.inView}`
      : animationClass;

  const style = {
    "--reveal-duration": `${duration}s`,
    "--reveal-delay": `${delay}s`,
    "--reveal-distance": `${distance}px`,
    "--reveal-scale": scaleFrom,
    "--reveal-ease": easing,
  } as CSSProperties;

  // `createElement` is used instead of JSX here because `as` is a union of
  // tag names: JSX would intersect every possible intrinsic element's ref
  // type for a variable tag, which a single shared HTMLElement ref can
  // never satisfy.
  return createElement(
    as,
    {
      ref: ref as Ref<Element>,
      className: `${stateClassName} ${className}`.trim(),
      style,
      onAnimationEnd: () => {
        if (once) setHasFinished(true);
      },
    },
    children
  );
}
