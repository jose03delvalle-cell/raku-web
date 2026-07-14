import { Children, isValidElement, type ReactNode } from "react";
import Reveal from "./Reveal";
import { DURATION, DISTANCE, STAGGER_STEP } from "./tokens";
import type { AnimationName, RevealTag } from "./types";

type StaggerProps = {
  children: ReactNode;
  as?: RevealTag;
  animation?: AnimationName;
  baseDelay?: number;
  step?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  className?: string;
};

export default function Stagger({
  children,
  as = "div",
  animation = "fade-up",
  baseDelay = 0,
  step = STAGGER_STEP,
  duration = DURATION.base,
  distance = DISTANCE.base,
  once = true,
  className = "",
}: StaggerProps) {
  const items = Children.toArray(children);

  return (
    <>
      {items.map((child, index) => (
        <Reveal
          key={isValidElement(child) && child.key !== null ? child.key : index}
          as={as}
          animation={animation}
          delay={baseDelay + index * step}
          duration={duration}
          distance={distance}
          once={once}
          className={className}
        >
          {child}
        </Reveal>
      ))}
    </>
  );
}
