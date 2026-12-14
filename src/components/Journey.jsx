import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring, useTransform,
} from "framer-motion";
import { useGSAP } from "@gsap/react";
import { education, experience } from "../data";
import { gsap } from "../lib/scroll";
import Skater from "./Skater";
import { Container, SectionHead, ease } from "./ui";

/* Journey as a side-scrolling world. The section pins; scrolling slides the world under Shivam
   in parallax layers (clouds, landmarks, street lamps + signboards). He stops at each chapter's
   signboard, ollies and changes outfit while the sky shifts colour. */
const [mca, bca] = education;
const [chemflo, tigbar] = experience;
const CHAPTERS = [
  { year: "2019", tag: "College", tint: "bg-tint-sun", sky: "#FBF1D6", when: bca.when, title: bca.title, org: bca.org, grade: bca.grade },
  { year: "2022", tag: "Graduated", tint: "bg-tint-lilac", sky: "#ECE8FB", when: mca.when, title: mca.title, org: mca.org, grade: mca.grade },
  { year: "2024", tag: "First job", tint: "bg-tint-mint", sky: "#E1F3EA", when: tigbar.when, title: tigbar.role, org: `${tigbar.org} · ${tigbar.where}`, points: tigbar.points },
  { year: "2025", tag: "Now", tint: "bg-tint-blue", sky: "#E2EAFC", when: chemflo.when, title: chemflo.role, org: `${chemflo.org} · ${chemflo.where}`, points: chemflo.points },
];
const LAST = CHAPTERS.length - 1;
const SCROLLS = 5; // viewport heights the ride lasts (longer = calmer)
const GROUND = 0.2; // ground band height, as a share of the stage
const GROW = [0.92, 0.96, 0.99, 1.03];
const SUN = ["#F7D774", "#C9BCF5", "#9FDDBF", "#A9C1F7"];

/* ---------- scenery ---------- */
const INK = "rgb(22 24 29 / 0.075)";
const WIN = "rgb(255 255 255 / 0.65)";

function Landmark({ i }) {
  if (i === 0)
    // college: low block with a clock tower and trees
    return (
      <svg viewBox="0 0 320 210" className="h-full w-auto">
        <circle cx={28} cy={168} r={26} fill={INK} />
        <circle cx={292} cy={164} r={30} fill={INK} />
        <rect x={40} y={110} width={240} height={100} rx={4} fill={INK} />
        <rect x={135} y={40} width={50} height={80} fill={INK} />
        <path d="M128 42 L160 12 L192 42Z" fill={INK} />
        <circle cx={160} cy={70} r={12} fill={WIN} />
        {[60, 100, 200, 240].map((x) => [128, 164].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width={22} height={22} rx={3} fill={WIN} />))}
        <rect x={146} y={164} width={28} height={46} rx={3} fill={WIN} />
      </svg>
    );
  if (i === 1)
    // university: columns, pediment and a dome
    return (
      <svg viewBox="0 0 320 210" className="h-full w-auto">
        <path d="M110 62 Q160 2 210 62Z" fill={INK} />
        <path d="M50 92 L160 50 L270 92Z" fill={INK} />
        <rect x={56} y={92} width={208} height={12} fill={INK} />
        {[70, 104, 138, 172, 206, 240].map((x) => <rect key={x} x={x} y={106} width={14} height={86} rx={2} fill={INK} />)}
        <rect x={44} y={192} width={232} height={18} rx={2} fill={INK} />
        <circle cx={160} cy={78} r={7} fill={WIN} />
      </svg>
    );
  if (i === 2)
    // startup office: two glass blocks
    return (
      <svg viewBox="0 0 320 210" className="h-full w-auto">
        <rect x={50} y={40} width={120} height={170} rx={6} fill={INK} />
        <rect x={180} y={86} width={100} height={124} rx={6} fill={INK} />
        {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={64 + c * 34} y={56 + r * 24} width={24} height={14} rx={2} fill={WIN} />))}
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`b${r}-${c}`} x={196 + c * 40} y={102 + r * 24} width={28} height={14} rx={2} fill={WIN} />))}
      </svg>
    );
  // today: modern towers
  return (
    <svg viewBox="0 0 320 210" className="h-full w-auto">
      <rect x={70} y={20} width={70} height={190} rx={8} fill={INK} />
      <rect x={104} y={0} width={3} height={22} fill={INK} />
      <rect x={150} y={64} width={60} height={146} rx={8} fill={INK} />
      <rect x={220} y={100} width={56} height={110} rx={8} fill={INK} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((r) => <rect key={r} x={82} y={36 + r * 20} width={46} height={8} rx={2} fill={WIN} />)}
      {[0, 1, 2, 3, 4, 5].map((r) => <rect key={`m${r}`} x={160} y={80 + r * 20} width={40} height={8} rx={2} fill={WIN} />)}
      {[0, 1, 2, 3].map((r) => <rect key={`s${r}`} x={230} y={116 + r * 22} width={36} height={8} rx={2} fill={WIN} />)}
    </svg>
  );
}

function Lamp() {
  return (
    <svg viewBox="0 0 30 120" className="h-full w-auto" aria-hidden>
      <rect x={13} y={14} width={4} height={106} rx={2} fill="rgb(22 24 29 / 0.16)" />
      <path d="M15 16 Q15 6 26 6" stroke="rgb(22 24 29 / 0.16)" strokeWidth={4} fill="none" strokeLinecap="round" />
      <circle cx={26} cy={10} r={5} fill="#F2C14E" opacity={0.85} />
    </svg>
  );
}

/* ---------- the signboard for a chapter ---------- */
function Board({ c, i, active, compact }) {
  const points = c.points ? (compact ? c.points.slice(0, 2) : c.points) : null;
  return (
    <motion.div
      animate={{ scale: active ? 1 : 0.94, opacity: active ? 1 : 0.7, y: active ? 0 : 8 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      className={`origin-bottom rounded-[24px] bg-surface p-5 ring-1 sm:p-6 ${
        active ? "shadow-[0_30px_70px_-30px_rgba(55,88,214,0.5)] ring-accent/25" : "shadow-sm ring-line"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-[13px] font-medium text-ink ${c.tint}`}>
          <span className="mr-1.5 font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
          {c.tag}
        </span>
        <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink tabular sm:text-3xl">{c.year}</span>
      </div>
      <h3 className="mt-3 font-display text-[clamp(1.1rem,1.8vw,1.45rem)] font-semibold leading-tight">{c.title}</h3>
      <p className="mt-1 text-[14px] font-medium text-accent sm:text-[15px]">{c.org}</p>
      <p className="mt-0.5 text-[13px] text-muted tabular">{c.when}</p>
      {c.grade && <span className="mt-3 inline-block rounded-full bg-surface-2 px-3 py-1 text-sm font-medium">{c.grade}</span>}
      {points && (
        <ul className="mt-3 space-y-1.5 text-[13.5px] leading-snug text-muted">
          {points.map((pt) => (
            <li key={pt} className="relative pl-3.5">
              <span className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-accent/50" aria-hidden="true" />
              {pt}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

/* ---------- the rider ---------- */
function Sparkles() {
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className={`absolute h-2.5 w-2.5 rounded-full ${i % 3 === 0 ? "bg-accent" : i % 3 === 1 ? "bg-[#F2C14E]" : "bg-[#7FD69A]"}`}
            initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }}
            animate={{ x: Math.cos(a) * 130, y: Math.sin(a) * 110, scale: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease }}
          />
        );
      })}
    </span>
  );
}

function Rider({ stage, lean }) {
  const hop = useAnimationControls();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    hop.start({
      y: ["0%", "-16%", "0%"],
      rotate: [0, -8, 0],
      transition: { duration: 0.62, times: [0, 0.4, 1], ease: ["easeOut", "easeIn"] },
    });
  }, [stage, hop]);

  return (
    <motion.div style={{ rotate: lean, originX: 0.5, originY: 1 }} className="relative h-full">
      <motion.div className="h-full origin-bottom" animate={{ scale: GROW[stage] }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
        <motion.div animate={hop} className="h-full origin-bottom">
          <div className="ride-bob relative h-full">
            {/* soft shadow under the board (cheaper than a filter on the image) */}
            <span className="absolute -bottom-1 left-[12%] h-3 w-[76%] rounded-full bg-[rgb(22_24_29/0.18)] blur-[6px]" aria-hidden />
            {/* all four looks are mounted (and so preloaded) up front; swapping is a crossfade, never a download */}
            {CHAPTERS.map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 origin-bottom"
                initial={false}
                animate={{ opacity: i === stage ? 1 : 0, scale: i === stage ? 1 : 0.94 }}
                transition={{ duration: 0.28, ease }}
                style={{ willChange: "opacity, transform" }}
              >
                <Skater look={i} className="h-full w-auto" />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <Sparkles key={stage} />
      </motion.div>
    </motion.div>
  );
}

/* ---------- layout maths (px), recomputed on resize ---------- */
function layout() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const wide = vw >= 768;
  const charH = wide ? Math.min(vh * 0.5, 460) : Math.min(vh * 0.3, 270);
  const charW = charH * 0.75;
  const charLeft = wide ? vw * 0.08 : vw * 0.04;
  const cardW = wide ? Math.min(420, vw * 0.34) : Math.min(vw * 0.86, 360);
  const arrival = wide ? charLeft + charW + 40 : (vw - cardW) / 2; // board's left edge when he reaches it
  const spacing = Math.max(vw * 0.9, 620);
  return { vw, vh, wide, charH, charW, charLeft, cardW, arrival, spacing, post: wide ? 56 : charH + 28 };
}

export default function Journey() {
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const worldRef = useRef(null);
  const midRef = useRef(null);
  const farRef = useRef(null);
  const roadRef = useRef(null);
  const [geo, setGeo] = useState(null);
  const [stage, setStage] = useState(0);
  const vel = useMotionValue(0);
  const lean = useSpring(useTransform(vel, [-3000, 0, 3000], [-6, 0, 6], { clamp: true }), { stiffness: 160, damping: 20 });
  const c = CHAPTERS[stage];

  useLayoutEffect(() => {
    let last = "";
    const on = () => {
      const g = layout();
      // Rebuild only when the width changes. Phones change the height whenever the address bar
      // slides in (e.g. on scrolling up); rebuilding then would snap the ride back to chapter 1.
      const key = `${g.vw}`;
      if (key !== last) {
        last = key;
        setGeo(g);
      }
    };
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  useGSAP(
    () => {
      if (reduce || !geo) return;
      const S = geo.spacing;
      const p = { t: 0 };
      const apply = () => {
        const x = -p.t * S;
        gsap.set(worldRef.current, { x });
        gsap.set(midRef.current, { x: x * 0.55 });
        gsap.set(farRef.current, { x: x * 0.18 });
        gsap.set(roadRef.current, { backgroundPositionX: `${x}px` });
        const s = Math.min(LAST, Math.floor(p.t + 0.03));
        setStage((v) => (v === s ? v : s));
      };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: apply,
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * SCROLLS}`,
          pin: true,
          scrub: 1.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => vel.set(self.getVelocity()),
        },
      });
      // pause at each signboard, glide between them
      tl.to(p, { t: 0, duration: 0.45 });
      for (let i = 1; i <= LAST; i++) {
        tl.to(p, { t: i, duration: 1, ease: "power2.inOut" }).to(p, { t: i, duration: i === LAST ? 0.45 : 0.6 });
      }
      // Start from wherever the page is scrolled to, not from chapter 1.
      tl.progress(tl.scrollTrigger ? tl.scrollTrigger.progress : 0);
      apply();
    },
    { scope: stageRef, dependencies: [geo, reduce], revertOnUpdate: true }
  );

  if (reduce) return <StaticJourney />;

  return (
    <section id="journey" className="pt-20 sm:pt-28" aria-labelledby="journey-title">
      <Container>
        <SectionHead id="journey-title" title="Journey" lede="From a college backpack to shipping production apps. Scroll to ride along." />
      </Container>

      <div ref={stageRef} className="relative mt-10 h-svh overflow-hidden">
        {geo && (
          <>
            {/* sky */}
            <motion.div className="absolute inset-0" animate={{ backgroundColor: c.sky }} transition={{ duration: 0.8, ease }} />
            <div className="absolute inset-0 bg-gradient-to-b from-surface/70 via-transparent to-transparent" />
            <motion.div
              aria-hidden
              className="absolute right-[8%] top-[14%] h-28 w-28 rounded-full sm:h-36 sm:w-36"
              animate={{ backgroundColor: SUN[stage] }}
              transition={{ duration: 0.8, ease }}
              style={{ opacity: 0.55 }}
            />

            {/* far: clouds */}
            <div ref={farRef} className="absolute left-0 top-[8%] h-[30%] will-change-transform" style={{ width: geo.spacing * 4 + geo.vw }} aria-hidden>
              {Array.from({ length: 14 }).map((_, k) => (
                <span
                  key={k}
                  className="absolute rounded-full bg-surface/80"
                  style={{
                    left: k * (geo.vw * 0.42) + ((k * 97) % 140),
                    top: `${(k * 37) % 70}%`,
                    width: 90 + ((k * 53) % 90),
                    height: 26 + ((k * 29) % 22),
                  }}
                />
              ))}
            </div>

            {/* mid: one landmark per chapter */}
            <div
              ref={midRef}
              className="absolute left-0 will-change-transform"
              style={{ bottom: `${GROUND * 100}%`, height: geo.wide ? "34%" : "22%", width: geo.spacing * 4 + geo.vw }}
              aria-hidden
            >
              {CHAPTERS.map((_, i) => (
                <div
                  key={i}
                  className="absolute bottom-0 h-full"
                  style={{ left: geo.arrival + 0.55 * i * geo.spacing + (geo.wide ? geo.cardW * 0.55 : geo.cardW * 0.2) }}
                >
                  <Landmark i={i} />
                </div>
              ))}
            </div>

            {/* ground + road */}
            <div className="absolute inset-x-0 bottom-0" style={{ height: `${GROUND * 100}%` }} aria-hidden>
              <div className="absolute inset-0 bg-[rgb(22_24_29/0.06)]" />
              <div className="absolute inset-x-0 top-0 h-[54px] bg-[rgb(22_24_29/0.07)]">
                <div
                  ref={roadRef}
                  className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2"
                  style={{
                    backgroundImage: "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.95) 0 28px, transparent 28px 64px)",
                    backgroundSize: "64px 3px",
                  }}
                />
              </div>
            </div>

            {/* near: lamps + signboards, moving 1:1 with the road */}
            <div
              ref={worldRef}
              className="absolute left-0 top-0 will-change-transform"
              style={{ bottom: `${GROUND * 100}%`, width: geo.spacing * 4 + geo.vw }}
            >
              {Array.from({ length: Math.ceil((geo.spacing * 4 + geo.vw) / 340) }).map((_, k) => (
                <div key={`l${k}`} className="absolute bottom-0 h-[16%] min-h-[70px]" style={{ left: k * 340 + 120 }} aria-hidden>
                  <Lamp />
                </div>
              ))}
              {CHAPTERS.map((ch, i) => (
                <div key={ch.title} className="absolute bottom-0 flex flex-col" style={{ left: geo.arrival + i * geo.spacing, width: geo.cardW }}>
                  <Board c={ch} i={i} active={i === stage} compact={!geo.wide} />
                  {/* posts */}
                  <div className="flex justify-between px-10" style={{ height: geo.post }} aria-hidden>
                    <span className="w-[5px] rounded-b bg-[rgb(22_24_29/0.18)]" />
                    <span className="w-[5px] rounded-b bg-[rgb(22_24_29/0.18)]" />
                  </div>
                </div>
              ))}
            </div>

            {/* the rider stays put while the world moves */}
            <div
              className="absolute z-10"
              style={{ left: geo.charLeft, bottom: `calc(${GROUND * 100}% - 40px)`, height: geo.charH, width: geo.charW }}
              aria-hidden
            >
              <Rider stage={stage} lean={lean} />
            </div>

            {/* progress */}
            <div className="absolute bottom-[6%] left-1/2 z-20 flex md:bottom-auto md:top-[max(5.5rem,9%)] -translate-x-1/2 items-center gap-3 rounded-full bg-surface/80 px-4 py-2 shadow-sm ring-1 ring-line backdrop-blur">
              <span className="font-mono text-[12px] text-muted tabular">
                {String(stage + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-1.5" aria-hidden>
                {CHAPTERS.map((_, i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 rounded-full"
                    animate={{ width: i === stage ? 22 : 6, backgroundColor: i <= stage ? "rgb(55 88 214)" : "rgb(22 24 29 / 0.15)" }}
                    transition={{ duration: 0.4, ease }}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* Reduced motion: the same chapters as a plain list, each with its picture. */
function StaticJourney() {
  return (
    <section id="journey" className="py-20 sm:py-28" aria-labelledby="journey-title">
      <Container>
        <SectionHead id="journey-title" title="Journey" lede="From a college backpack to shipping production apps." />
        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {CHAPTERS.map((ch, i) => (
            <li key={ch.title} className="flex items-end gap-4">
              <div className="h-40 shrink-0">
                <Skater look={i} className="h-full w-auto" />
              </div>
              <div className="min-w-0 flex-1">
                <Board c={ch} i={i} active compact={false} />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
