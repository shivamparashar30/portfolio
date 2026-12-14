import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { links } from "../data";
import { scrollToId } from "../lib/scroll";
import { Container, Icon, ease } from "./ui";

/** Back to top, with a ring that fills as you read down the page. */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 900));
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => scrollToId("top")}
          aria-label="Back to top"
          className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-surface text-ink shadow-[0_10px_30px_-12px_rgba(22,24,29,0.35)] sm:bottom-8 sm:right-8"
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.3, ease }}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="22.5" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
            <motion.circle
              cx="24"
              cy="24"
              r="22.5"
              fill="none"
              stroke="rgb(var(--accent))"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <span className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
            <Icon name="arrowUp" className="h-5 w-5" />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function Footer() {
  return (
    <footer>
      <Container className="flex flex-col gap-6 py-10 text-[15px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Shivam Parashar</p>
        <div className="flex items-center gap-6">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
            LinkedIn
          </a>
          <button type="button" onClick={() => scrollToId("top")} className="transition-colors hover:text-ink">
            Back to top
          </button>
        </div>
      </Container>
    </footer>
  );
}
