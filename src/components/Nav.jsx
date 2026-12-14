import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { links, nav, projects } from "../data";
import { scrollToId } from "../lib/scroll";
import { Icon, ease } from "./ui";
import Resume from "../assets/file/Shivam_Parashar_Resume_Nov_26.pdf";
import Avatar from "../assets/web/photo-cutout.webp";

const HINTS = {
  restaurant: "Restaurant system, live in production",
  work: `${projects.length} apps across mobile and web`,
  toolkit: "Languages, frameworks and tools",
  journey: "Experience and education",
  contact: "Let's build something together",
};

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

  // Which section is on screen, for the active indicator
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          solid || open ? "border-line bg-bg/95 md:bg-bg/85 md:backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease }}
      >
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => go(e, "top")}
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            Shivam Parashar
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[15px] transition-colors duration-200 ${
                      active === item.id ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-surface shadow-sm ring-1 ring-line"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={Resume}
              download="Shivam_Parashar_Resume.pdf"
              className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-[15px] text-bg transition-[filter] duration-200 hover:brightness-125 sm:inline-flex"
            >
              Resume
              <Icon name="download" className="h-4 w-4" />
            </a>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors md:hidden ${open ? "bg-surface shadow-sm ring-1 ring-line" : "hover:bg-surface"}`}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[45] bg-ink/25 backdrop-blur-[3px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-x-3 top-[72px] z-[48] max-h-[calc(100svh-88px)] origin-top-right overflow-y-auto rounded-[28px] bg-surface p-2 shadow-[0_30px_60px_-20px_rgba(22,24,29,0.45)] ring-1 ring-line md:hidden"
              initial={{ opacity: 0, scale: 0.92, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8, transition: { duration: 0.18 } }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              {/* profile header */}
              <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-tint-peach via-tint-sun to-tint-blue px-4 py-3.5">
                <div className="flex items-center gap-3.5">
                  <span className="relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full bg-white/60 ring-2 ring-white">
                    <img src={Avatar} alt="" className="absolute left-1/2 top-[-6%] w-[230%] max-w-none -translate-x-[47%]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold leading-tight text-ink">Shivam Parashar</p>
                    <p className="text-[13px] text-ink/70">Mobile &amp; web developer</p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2 py-0.5 text-[12px] font-medium text-ink">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-70" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
                      </span>
                      Open to new roles
                    </span>
                  </div>
                </div>
              </div>

              {/* links */}
              <motion.ul
                className="mt-1.5 flex flex-col"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } } }}
              >
                {nav.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease } } }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => go(e, item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors duration-200 active:scale-[0.99] ${
                          isActive ? "bg-accent/[0.08]" : "hover:bg-surface-2/60"
                        }`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className={`block font-display text-[19px] font-semibold leading-snug tracking-tight ${isActive ? "text-accent" : "text-ink"}`}>
                            {item.label}
                          </span>
                          <span className="block text-[12.5px] leading-snug text-faint">{HINTS[item.id]}</span>
                        </span>
                        <Icon
                          name="arrowUpRight"
                          className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                            isActive ? "text-accent" : "text-faint opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* actions */}
              <motion.div
                className="mt-1.5 flex items-center gap-2 border-t border-line px-1.5 pb-1.5 pt-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease, delay: 0.3 }}
              >
                <a
                  href={Resume}
                  download="Shivam_Parashar_Resume.pdf"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-accent font-medium text-accent-ink shadow-[0_10px_24px_-12px_rgb(var(--accent))] active:scale-[0.98]"
                >
                  Download resume
                  <Icon name="download" className="h-4 w-4" />
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-ink active:scale-95"
                >
                  <Icon name="github" />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-ink active:scale-95"
                >
                  <Icon name="linkedin" />
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
