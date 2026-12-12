"use client";

import { useEffect } from "react";

/**
 * One observer for every `.reveal` element on the page.
 *
 * State lives in data attributes, never in `className`: React rewrites the
 * whole class attribute whenever a component's className changes (an
 * accordion row opening, say), which would wipe a class added here and hide
 * the element again. Attributes React did not render are left alone.
 *
 * - `<html data-reveal="ready">` turns the hidden state on, only once JS runs,
 *   so content is always visible without JavaScript.
 * - `data-revealed="instant"`: already on screen when the page loads, shown as is.
 * - `data-revealed="in"`: scrolled into view later, plays the entrance animation.
 *
 * Render it inside a page, after its sections, so it starts once they have hydrated.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const track = (el: Element) => {
      if (el.hasAttribute("data-revealed")) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.setAttribute("data-revealed", "instant");
      else io.observe(el);
    };

    document.querySelectorAll(".reveal").forEach(track);
    root.setAttribute("data-reveal", "ready");

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.classList.contains("reveal")) track(node);
          node.querySelectorAll(".reveal").forEach(track);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.removeAttribute("data-reveal");
    };
  }, []);

  return null;
}
