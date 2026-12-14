import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { restaurant } from "../data";
import { gsap, ScrollTrigger, scrollToY } from "../lib/scroll";
import { DeviceFrame, screens } from "./Screens";
import { Container, Icon, ease } from "./ui";

// The story pins on every screen; only reduced-motion users get the static tab version.
const PIN_QUERY = "(prefers-reduced-motion: no-preference)";
// Big enough for the side-by-side layout; smaller screens get the stacked pinned layout.
const WIDE_QUERY = "(min-width: 1024px) and (min-height: 700px)";
const SCROLLS = 1.8; // how many viewport-heights the pinned story lasts

function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

function Header() {
  const r = restaurant;
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-rms-ivory/10 px-3 py-1 text-sm text-rms-ivory ring-1 ring-rms-ivory/20">
          <span className="h-2 w-2 rounded-full bg-[#7fd69a]" aria-hidden="true" />
          {r.status}
        </span>
        <h2 id="restaurant-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-rms-ivory">
          {r.title}
        </h2>
        <p className="mt-2 max-w-[52ch] text-[15px] text-rms-ivory/75 sm:text-base">{r.summary}</p>
      </div>
      <dl className="flex shrink-0 gap-6">
        {r.facts.map((f) => (
          <div key={f.label}>
            <dt className="sr-only">{f.label}</dt>
            <dd className="font-display text-3xl font-semibold text-rms-ivory tabular">{f.value}</dd>
            <dd className="text-sm text-rms-ivory/65">{f.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Stage({ k, phoneClass }) {
  const { device, w, h } = screens[k];
  const phone = device === "phone";
  // Wide screens fit inside the stage by width *and* height (12px = the bezel), so short laptops never crop them.
  const fit = { width: `min(100cqw, calc((100cqh - 12px) * ${w / h} + 12px))` };
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={k}
        className="absolute inset-0 flex items-center justify-center [container-type:size]"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30, scale: 0.98, transition: { duration: 0.3, ease } }}
        transition={{ duration: 0.6, ease }}
      >
        {phone ? <DeviceFrame k={k} className={phoneClass} /> : <div style={fit}><DeviceFrame k={k} className="w-full" /></div>}
      </motion.div>
    </AnimatePresence>
  );
}

function StepList({ active, onPick, fillRefs }) {
  return (
    <ol className="flex flex-col gap-1">
      {restaurant.steps.map((s, i) => {
        const on = i === active;
        return (
          <li key={s.key}>
            <button
              type="button"
              onClick={() => onPick(i)}
              aria-current={on ? "step" : undefined}
              className={`relative w-full overflow-hidden rounded-2xl px-4 py-3 text-left transition-colors duration-300 ${
                on ? "bg-rms-ivory text-rms-ink" : "text-rms-ivory/60 hover:bg-rms-ivory/5 hover:text-rms-ivory"
              }`}
            >
              <span className="flex items-baseline gap-3">
                <span className={`text-sm ${on ? "text-rms-terracotta" : ""}`}>{s.who}</span>
                <span className="font-display text-lg font-semibold">{s.title}</span>
              </span>
              {on && <span className="mt-1 block text-[15px] leading-snug text-rms-mute">{s.body}</span>}
              {fillRefs && (
                <span className="absolute bottom-0 left-4 right-4 h-[2px] overflow-hidden rounded bg-transparent" aria-hidden="true">
                  <span ref={(el) => (fillRefs.current[i] = el)} className="block h-full origin-left scale-x-0 bg-rms-terracotta" />
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* The panel pins for ~2 scrolls while the four screens play through. */
function Pinned({ wide }) {
  const n = restaurant.steps.length;
  const pinRef = useRef(null);
  const stRef = useRef(null);
  const fillRefs = useRef([]);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      stRef.current = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * SCROLLS}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress * n;
          const idx = Math.min(n - 1, Math.floor(p));
          setActive((cur) => (cur === idx ? cur : idx));
          fillRefs.current.forEach((el, i) => el && gsap.set(el, { scaleX: Math.min(1, Math.max(0, p - i)) }));
        },
      });
    },
    { scope: pinRef }
  );

  const pick = (i) => {
    const st = stRef.current;
    if (st) scrollToY(st.start + ((i + 0.5) / n) * (st.end - st.start));
  };

  if (wide) {
    return (
      <div ref={pinRef} className="flex h-screen items-center pt-16">
        <Container>
          <div className="flex h-[calc(100vh-112px)] max-h-[780px] flex-col rounded-[32px] bg-rms-forest p-8 xl:p-10">
            <Header />
            <div className="mt-8 grid min-h-0 flex-1 grid-cols-12 gap-8">
              <div className="col-span-5 flex flex-col justify-center">
                <StepList active={active} onPick={pick} fillRefs={fillRefs} />
              </div>
              <div className="relative col-span-7 min-h-0">
                <Stage k={restaurant.steps[active].key} phoneClass="h-full w-auto aspect-[356/716]" />
              </div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const step = restaurant.steps[active];
  return (
    <div ref={pinRef} className="flex h-svh flex-col pb-3 pt-[72px]">
      <Container className="flex min-h-0 w-full flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col rounded-[28px] bg-rms-forest p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 id="restaurant-title" className="text-[clamp(1.25rem,5.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-rms-ivory">
              {restaurant.title}
            </h2>
            <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rms-ivory/10 px-2.5 py-1 text-[12px] text-rms-ivory ring-1 ring-rms-ivory/20">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7fd69a]" aria-hidden="true" />
              Live
            </span>
          </div>

          {/* Four segments that fill as you scroll; tap one to jump there */}
          <ol className="mt-4 grid grid-cols-4 gap-2">
            {restaurant.steps.map((s, i) => (
              <li key={s.key}>
                <button type="button" onClick={() => pick(i)} aria-current={i === active ? "step" : undefined} className="w-full text-left">
                  <span className="block h-[3px] overflow-hidden rounded-full bg-rms-ivory/15">
                    <span ref={(el) => (fillRefs.current[i] = el)} className="block h-full origin-left scale-x-0 bg-rms-terracotta" />
                  </span>
                  <span className={`mt-1.5 block text-[12px] font-medium transition-colors sm:text-sm ${i === active ? "text-rms-ivory" : "text-rms-ivory/50"}`}>
                    {s.who}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="relative mt-3 min-h-0 flex-1">
            <Stage k={step.key} phoneClass="h-full max-w-full w-auto aspect-[356/716]" />
          </div>

          <div className="mt-3 min-h-[64px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={step.key}
                className="text-[14px] leading-snug text-rms-ivory/80 sm:text-[15px]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease }}
              >
                <span className="font-semibold text-rms-ivory">{step.title}.</span> {step.body}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </div>
  );
}

/* Reduced motion: same panel, with tabs instead of a scroll-driven story. */
function Compact() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const n = restaurant.steps.length;

  useEffect(() => {
    if (!inView || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 4000);
    return () => clearInterval(id);
  }, [inView, touched, n]);

  const step = restaurant.steps[active];
  const phone = screens[step.key].device === "phone";

  return (
    <Container>
      <div ref={ref} className="rounded-[28px] bg-rms-forest p-5 sm:p-8">
        <Header />
        <div role="tablist" aria-label="Who uses it" className="-mx-1 mt-6 flex gap-1 overflow-x-auto px-1 pb-1">
          {restaurant.steps.map((s, i) => (
            <button
              key={s.key}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => {
                setTouched(true);
                setActive(i);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                i === active ? "bg-rms-ivory text-rms-ink" : "text-rms-ivory/70 hover:text-rms-ivory"
              }`}
            >
              {s.who}
            </button>
          ))}
        </div>
        <div className="relative mt-5" style={{ height: phone ? "min(520px, 118vw)" : "auto" }}>
          {phone ? (
            <Stage k={step.key} phoneClass="h-full w-auto aspect-[356/716]" />
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
                <DeviceFrame k={step.key} className="w-full" />
              </motion.div>
            </AnimatePresence>
          )}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={step.key}
            className="mt-5 text-[15px] text-rms-ivory/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <span className="font-semibold text-rms-ivory">{step.title}.</span> {step.body}
          </motion.p>
        </AnimatePresence>
      </div>
    </Container>
  );
}

export default function CaseStudy() {
  const pinned = useMedia(PIN_QUERY);
  const wide = useMedia(WIDE_QUERY);
  const r = restaurant;

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(id);
  }, [pinned, wide]);

  return (
    <section id="restaurant" className="relative pt-8 sm:pt-12" aria-labelledby="restaurant-title">
      {pinned ? <Pinned key={wide ? "wide" : "stacked"} wide={wide} /> : <Compact />}
      <Container className="pt-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <span className="mr-1">Built with</span>
          {r.stack.map((t) => (
            <span key={t} className="rounded-full bg-surface px-3 py-1 ring-1 ring-line">
              {t}
            </span>
          ))}
          {r.liveUrl && (
            <a
              href={r.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-accent-ink"
            >
              Visit the live product
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
