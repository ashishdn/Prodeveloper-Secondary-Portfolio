"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

let instance: Lenis | null = null;

export const smoothScroll = {
  /** Pause and resume smooth scrolling, e.g. while the full-screen menu covers the page. */
  stop: () => instance?.stop(),
  start: () => instance?.start(),
  /** Glide until the element sits in the middle of the viewport. */
  center(el: HTMLElement) {
    // A plain number: Lenis would subtract scroll-padding from an element target.
    const top = el.getBoundingClientRect().top + window.scrollY - (window.innerHeight - el.offsetHeight) / 2;
    if (instance) {
      instance.scrollTo(top);
    } else {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    }
  },
};

/**
 * Site-wide smooth scrolling (Lenis). Mouse wheels and trackpads glide; touch
 * screens keep their native scrolling. Same-page anchor links glide too and
 * still respect `scroll-padding-top`, so sections land below the fixed header.
 * With reduced motion requested, Lenis scrolls 1:1 and jumps to anchors.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true, stopInertiaOnNavigate: true });
    instance = lenis;
    return () => {
      lenis.destroy();
      if (instance === lenis) instance = null;
    };
  }, []);
  return null;
}
