import { forwardRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, projectTabs } from "../data";
import { scrollToId } from "../lib/scroll";
import { OwnerScreen, Scaled } from "./Screens";
import { Container, Icon, SectionHead, ease } from "./ui";

const TINTS = ["bg-tint-blue", "bg-tint-peach", "bg-tint-mint", "bg-tint-lilac", "bg-tint-sun"];

function Cover({ p }) {
  if (p.cover === "restaurant") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-rms-forest p-6">
        <div className="w-full overflow-hidden rounded-lg shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <Scaled width={960} height={600}>
            <OwnerScreen />
          </Scaled>
        </div>
      </div>
    );
  }
  if (p.img) {
    return (
      <img
        src={p.img}
        alt={`${p.title} screenshots`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-end p-6">
      <span className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-ink transition-transform duration-700 ease-out group-hover:-translate-y-1">
        {p.title}
      </span>
    </div>
  );
}

const Card = forwardRef(function Card({ p }, ref) {
  const external = !p.internal;
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, ease }}
      className="min-w-0"
    >
      <a
        href={p.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={(e) => {
          if (!p.internal) return;
          e.preventDefault();
          scrollToId(p.href.slice(1));
        }}
        className="group flex h-full flex-col rounded-[24px] bg-surface p-3 ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(22,24,29,0.25)]"
      >
        <div className={`relative aspect-[16/10] overflow-hidden rounded-[18px] ${p.tint || "bg-tint-blue"}`}>
          <Cover p={p} />
          <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[12px] font-medium text-ink shadow-[0_6px_16px_-8px_rgba(22,24,29,0.45)] ring-1 ring-black/5 backdrop-blur-md">
            <Icon name={p.platform.icon} className="h-3.5 w-3.5" strokeWidth={2} />
            {p.platform.badge}
          </span>
          {(p.live || p.internal) && (
            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Live
            </span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 px-2">
          <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em]">{p.title}</h3>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-accent">
            {p.internal ? "Case study" : p.live ? "Live site" : "Code"}
            <span className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <Icon name={p.internal ? "arrowUp" : "arrowUpRight"} className="h-4 w-4" />
            </span>
          </span>
        </div>
        <p className="mt-2 max-w-[48ch] px-2 text-[15px] text-muted">{p.desc}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 px-2 pb-2 pt-4 text-[13px] text-muted">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full bg-surface-2/70 px-2.5 py-1">{t}</li>
          ))}
        </ul>
      </a>
    </motion.li>
  );
});

export default function Projects() {
  const [tab, setTabState] = useState(projectTabs[0].id);
  const [seen, setSeen] = useState(() => new Set([projectTabs[0].id]));
  const setTab = (id) => {
    setTabState(id);
    setSeen((s) => (s.has(id) ? s : new Set(s).add(id)));
  };
  const count = (id) => projects.filter((p) => p.type === id).length;
  const current = projectTabs.find((t) => t.id === tab);
  const shown = projects.filter((p) => p.type === tab);

  const onKey = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + projectTabs.length) % projectTabs.length;
    setTab(projectTabs[next].id);
    document.getElementById(`tab-${projectTabs[next].id}`)?.focus();
  };

  return (
    <section id="work" className="py-20 sm:py-28" aria-labelledby="work-title">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            id="work-title"
            title="Selected work"
            lede="Mobile apps, web apps, and products that run on both, designed, built and shipped end to end."
          />
          <div role="tablist" aria-label="Project type" className="flex w-full self-start rounded-full bg-surface p-1 ring-1 ring-line sm:inline-flex sm:w-auto lg:self-end">
            {projectTabs.map((t, i) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                aria-controls="work-panel"
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`relative whitespace-nowrap flex-1 rounded-full px-2.5 py-2.5 text-[14px] sm:flex-none sm:px-3.5 sm:text-[15px] transition-colors duration-200 sm:px-5 ${
                  tab === t.id ? "text-accent-ink" : "text-muted hover:text-ink"
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="work-tab"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative inline-flex items-center justify-center gap-1.5 sm:gap-2">
                  <Icon name={t.icon} className="hidden h-4 w-4 sm:block" strokeWidth={1.9} />
                  {t.label}
                  <span
                    className={`rounded-full px-1.5 text-[12px] font-semibold tabular-nums leading-5 transition-colors ${
                      tab === t.id ? "bg-white/20 text-accent-ink" : "bg-surface-2 text-muted"
                    }`}
                  >
                    {count(t.id)}
                  </span>
                </span>
                {!seen.has(t.id) && tab !== t.id && (
                  <span className="absolute right-1 top-1 flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.ul
          id="work-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          layout
          className={`mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 ${shown.length <= 2 ? "" : "lg:grid-cols-3"}`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <Card key={`${tab}-${p.title}`} p={{ ...p, tint: TINTS[i % TINTS.length], platform: current }} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </section>
  );
}
