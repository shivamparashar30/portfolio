import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  siTypescript, siJavascript, siPython, siOpenjdk, siReact, siExpo, siRedux, siAppstore, siGoogleplay,
  siNextdotjs, siVite, siTailwindcss, siReactquery, siSupabase, siPostgresql, siNodedotjs, siExpress,
  siMongodb, siFirebase, siGit, siGithub, siTurborepo, siJest, siVercel, siPostman, siJira,
} from "simple-icons";
import { toolkit } from "../data";
import { Container, SectionHead, ease } from "./ui";

/* Brand logos (simple-icons, CC0). Items without an official mark fall back to a monogram. */
const LOGOS = {
  TypeScript: siTypescript, JavaScript: siJavascript, Python: siPython, Java: siOpenjdk,
  "React Native": siReact, React: siReact, Expo: siExpo, "EAS Build": siExpo, "Redux Toolkit": siRedux,
  "App Store": siAppstore, "Play Store": siGoogleplay, "Next.js": siNextdotjs, Vite: siVite,
  "Tailwind CSS": siTailwindcss, "TanStack Query": siReactquery, Supabase: siSupabase,
  PostgreSQL: siPostgresql, "Edge Functions": siSupabase, "Node.js": siNodedotjs, "Express.js": siExpress,
  MongoDB: siMongodb, Firebase: siFirebase, Git: siGit, GitHub: siGithub, Turborepo: siTurborepo,
  Jest: siJest, Vercel: siVercel, Postman: siPostman, Jira: siJira,
};
const MONO = { SQL: ["SQL", "#336791"], Zustand: ["Zu", "#443E38"], Reanimated: ["Re", "#001A72"], "Row-Level Security": ["RLS", "#1F7A54"] };

const TINTS = ["bg-tint-blue", "bg-tint-mint", "bg-tint-peach", "bg-tint-lilac", "bg-tint-sun"];

// Light brand colours (JS yellow) need a dark glyph to stay readable.
const isLight = (hex) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
};

function Logo({ name, size = 44, className = "" }) {
  const icon = LOGOS[name];
  const hex = icon ? `#${icon.hex}` : MONO[name]?.[1] || "#3758D6";
  const fg = icon && isLight(icon.hex) ? "#16181d" : "#fff";
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-[12px] shadow-[inset_0_-2px_0_rgba(0,0,0,0.12)] ${className}`}
      style={className ? { background: hex, color: fg } : { width: size, height: size, background: hex, color: fg }}
    >
      {icon ? (
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="currentColor">
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="font-mono text-[11px] font-semibold tracking-tight">{MONO[name]?.[0] || name.slice(0, 2)}</span>
      )}
    </span>
  );
}

/* Two rows of every tool, sliding in opposite directions. */
function Marquee() {
  const all = [...new Set(toolkit.flatMap((r) => r.items))].filter((n) => LOGOS[n]);
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  return (
    <div className="marquee mt-12 space-y-3 overflow-hidden py-1" aria-hidden>
      {rows.map((row, r) => (
        <div
          key={r}
          className="marquee-track flex w-max gap-3"
          data-reverse={r === 1 ? "" : undefined}
          style={{ "--marquee-speed": `${row.length * 3.2}s` }}
        >
          {[...row, ...row].map((n, i) => (
            <span
              key={i}
              className="flex items-center gap-2.5 rounded-full bg-surface py-1.5 pl-1.5 pr-4 text-[14px] font-medium text-ink ring-1 ring-line"
            >
              <Logo name={n} size={28} />
              {n}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Toolkit() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const group = toolkit[active];

  const onKey = (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + toolkit.length) % toolkit.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="toolkit" className="py-20 sm:py-28" aria-labelledby="toolkit-title">
      <Container>
        <SectionHead id="toolkit-title" title="Toolkit" lede="The stack I ship with every day, from the phone in your hand to the database behind it." />
      </Container>

      <Marquee />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.7, ease }}
          className="mt-10 grid gap-3 rounded-[32px] bg-surface p-3 ring-1 ring-line lg:grid-cols-12"
        >
          {/* Category list: horizontal chips on phones, a vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Toolkit categories"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:p-2"
          >
            {toolkit.map((row, i) => {
              const on = i === active;
              return (
                <button
                  key={row.label}
                  ref={(el) => (tabs.current[i] = el)}
                  role="tab"
                  id={`tk-tab-${i}`}
                  aria-selected={on}
                  aria-controls="tk-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="relative shrink-0 rounded-[20px] px-4 py-3 text-left transition-colors lg:px-5 lg:py-4"
                >
                  {on && (
                    <motion.span
                      layoutId="tk-pill"
                      className={`absolute inset-0 rounded-[20px] ${TINTS[i % TINTS.length]}`}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative flex items-center gap-3">
                    <span className={`font-mono text-[12px] ${on ? "text-ink" : "text-faint"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-[16px] font-semibold lg:text-[19px] ${on ? "text-ink" : "text-muted"}`}>{row.label}</span>
                    <span className="ml-auto hidden rounded-full bg-surface/70 px-2 py-0.5 font-mono text-[11px] text-muted lg:inline">
                      {row.items.length}
                    </span>
                  </span>
                  {on && (
                    <span className="relative mt-1 hidden pl-[34px] text-[14px] leading-snug text-muted lg:block">{row.blurb}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active category: a grid of logo tiles */}
          <div
            id="tk-panel"
            role="tabpanel"
            aria-labelledby={`tk-tab-${active}`}
            className={`relative rounded-[24px] p-3 transition-colors duration-500 sm:p-6 lg:col-span-8 ${TINTS[active % TINTS.length]}`}
          >
            <p className="mb-3 px-1 text-[15px] text-muted lg:hidden">{group.blurb}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={group.label}
                className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3"
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  show: { transition: { staggerChildren: 0.04 } },
                  exit: { opacity: 0, transition: { duration: 0.15 } },
                }}
              >
                {group.items.map((name) => (
                  <motion.li
                    key={name}
                    variants={{
                      hidden: { opacity: 0, y: 14, scale: 0.97 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
                    }}
                    whileHover={{ y: -4 }}
                    className="flex items-center gap-2.5 rounded-[16px] bg-surface p-2.5 sm:gap-3 sm:rounded-[18px] shadow-[0_1px_2px_rgba(22,24,29,0.05)] ring-1 ring-black/5 transition-shadow hover:shadow-[0_12px_28px_-12px_rgba(22,24,29,0.25)] sm:p-4"
                  >
                    <Logo name={name} className="h-9 w-9 rounded-[10px] sm:h-11 sm:w-11 sm:rounded-[12px]" />
                    <span className="min-w-0 break-words text-[13px] font-medium leading-tight text-ink sm:text-[15px]">{name}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
