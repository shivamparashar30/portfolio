import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// Phone address bars resize the viewport while scrolling; ignore that so pinned sections do not jump.
ScrollTrigger.config({ ignoreMobileResize: true });

let lenis = null;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
 *  Skipped entirely for reduced-motion users (native scrolling). */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {};
  // A touch slower than native: each wheel step travels less and glides a little longer.
  lenis = new Lenis({ duration: 1.35, wheelMultiplier: 0.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to a section id (or the top with "top"), smoothly when Lenis runs. */
export function scrollToId(id) {
  const offset = -72;
  if (id === "top") {
    lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  history.replaceState(null, "", `#${id}`);
}

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export { gsap, ScrollTrigger };
