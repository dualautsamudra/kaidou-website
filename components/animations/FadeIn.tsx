"use client";

import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "motion/react";

import type { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
}

export default function FadeIn({
  children,
  delay = 0,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={
          prefersReducedMotion
            ? false
            : {
                opacity: 0,
                y: 40,
              }
        }
        whileInView={
          prefersReducedMotion
            ? undefined
            : {
                opacity: 1,
                y: 0,
              }
        }
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={
          prefersReducedMotion
            ? {
                duration: 0,
              }
            : {
                duration: 0.6,
                delay,
              }
        }
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}