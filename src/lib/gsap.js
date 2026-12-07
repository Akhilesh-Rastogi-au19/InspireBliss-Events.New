import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

/**
 * Runs GSAP animations only when the user has not enabled reduced motion.
 * Automatically integrates with the enclosing useGSAP / gsap.context scope.
 */
export function runWithMotion(setupFn, scope) {
  const mm = gsap.matchMedia(scope);
  mm.add(REDUCED_MOTION_QUERY, setupFn);
  return mm;
}

/**
 * Staggers children of a section heading upward when scrolled into view.
 */
export function revealHeading(targets, trigger, options = {}) {
  const {
    y = 28,
    duration = 0.75,
    stagger = 0.1,
    start = "top 84%",
  } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease: "power3.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });
}

/**
 * Reveals a grid of cards with a staggered entrance when scrolled into view.
 */
export function revealCards(targets, trigger, options = {}) {
  const {
    y = 40,
    scale = 0.96,
    duration = 0.7,
    stagger = 0.1,
    start = "top 82%",
  } = options;

  return gsap.from(targets, {
    y,
    scale,
    opacity: 0,
    duration,
    stagger,
    ease: "power3.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });
}

export { gsap, ScrollTrigger, useGSAP };
