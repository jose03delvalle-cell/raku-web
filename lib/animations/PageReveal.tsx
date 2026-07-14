import type { CSSProperties } from "react";
import { DURATION, EASE } from "./tokens";
import styles from "./animations.module.css";

type PageRevealProps = {
  color?: string;
  duration?: number;
  delay?: number;
  easing?: string;
};

export default function PageReveal({
  color = "var(--color-charcoal)",
  duration = DURATION.slow,
  delay = 0.15,
  easing = EASE.inOut,
}: PageRevealProps) {
  const style = {
    "--reveal-page-color": color,
    "--reveal-duration": `${duration}s`,
    "--reveal-delay": `${delay}s`,
    "--reveal-ease": easing,
  } as CSSProperties;

  return (
    <div aria-hidden="true" className={styles.pageRevealOverlay} style={style} />
  );
}
