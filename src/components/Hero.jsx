import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Profile from "../assets/web/photo-cutout.webp";
import Resume from "../assets/file/Shivam_Parashar_Resume_Nov_26.pdf";
import { links } from "../data";
import { scrollToId } from "../lib/scroll";
import { Container, Icon, ease } from "./ui";

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

function Words({ text, className = "", delay = 0 }) {
  return (
    <span className={`block ${className}`} aria-hidden="true">
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.08 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Badge({ children, className, delay, tint, small = false }) {
  return (
    <motion.span
      className={`absolute z-10 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease, delay }}
    >
      <span
        className={`float-y inline-flex items-center gap-2 rounded-full ${tint} ${small ? "px-3 py-1.5 text-[13px]" : "px-3.5 py-2 text-sm"} font-medium text-ink shadow-[0_8px_24px_-12px_rgba(22,24,29,0.35)] ring-1 ring-white`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </span>
    </motion.span>
  );
}

/*
 * Pop-out portrait: a background-free cut-out rises out of a gradient disc,
 * head breaking above the circle. `size` sets --s (the disc diameter).
 */
function Photo({ size, parallax = false }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const discX = useTransform(sx, (v) => v * 6);
  const discY = useTransform(sy, (v) => v * 6);
  const faceX = useTransform(sx, (v) => v * 14);
  const faceY = useTransform(sy, (v) => v * 10);

  useEffect(() => {
    if (!parallax || reduce) return;
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [parallax, reduce, mx, my]);

  return (
    <div className={`relative h-[calc(var(--s)*1.3)] w-[var(--s)] shrink-0 ${size}`}>
      {/* gradient disc */}
      <motion.div
        className="absolute bottom-0 left-0 h-[var(--s)] w-[var(--s)]"
        style={{ x: discX, y: discY }}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.15 }}
        aria-hidden="true"
      >
        <span className="absolute -inset-6 rounded-full" style={{ background: "radial-gradient(closest-side, rgb(var(--tint-sun) / 0.9) 70%, rgb(var(--tint-sun) / 0))" }} />
        <span className="absolute inset-0 rounded-full bg-gradient-to-br from-tint-peach via-tint-sun to-tint-blue ring-4 ring-surface" />
        <span className="absolute inset-[8%] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(255 255 255 / 0.45), rgb(255 255 255 / 0))" }} />
        {/* accent ring that draws itself */}
        <svg className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] -rotate-90" viewBox="0 0 100 100">
          <motion.circle
            cx="50"
            cy="50"
            r="49"
            fill="none"
            stroke="rgb(var(--accent))"
            strokeOpacity="0.55"
            strokeWidth="0.6"
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 0.72 }}
            transition={{ duration: 1.6, ease, delay: 0.45 }}
          />
        </svg>
      </motion.div>

      {/* person: clipped to the disc's lower half, free above it */}
      <div className="absolute inset-0 overflow-hidden rounded-b-[calc(var(--s)/2)]">
        <motion.div
          className="absolute -bottom-[2%] left-[calc(var(--s)*-0.225)] w-[calc(var(--s)*1.45)]"
          style={{ x: faceX, y: faceY }}
        >
          <motion.img
            src={Profile}
            alt="Portrait of Shivam Parashar"
            width="900"
            height="793"
            decoding="async"
            fetchpriority="high"
            className="block w-full max-w-none drop-shadow-[0_18px_24px_rgba(22,24,29,0.22)]"
            initial={reduce ? false : { opacity: 0, y: "22%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 1.1, ease, delay: 0.35 }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-12 pt-20 sm:pb-24 sm:pt-28 lg:flex lg:min-h-[92svh] lg:items-center lg:pt-24">
      {/* soft colour washes */}
      <div className="pointer-events-none absolute -right-48 -top-48 h-[640px] w-[640px] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(var(--tint-blue)), rgb(var(--tint-blue) / 0))" }} aria-hidden="true" />
      <div className="pointer-events-none absolute -left-48 -bottom-16 h-[540px] w-[540px] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(var(--tint-peach) / 0.75), rgb(var(--tint-peach) / 0))" }} aria-hidden="true" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-10 flex justify-center pt-4 lg:hidden">
              <div className="relative">
                <Photo size="[--s:210px] sm:[--s:250px]" />
                <Badge className="-left-14 top-[44%]" delay={1.0} tint="bg-tint-mint" small>
                  React Native
                </Badge>
                <Badge className="-right-8 top-[60%]" delay={1.15} tint="bg-tint-lilac" small>
                  Supabase
                </Badge>
                <Badge className="-left-3 bottom-1" delay={1.3} tint="bg-tint-sun" small>
                  React
                </Badge>
              </div>
            </div>

            <motion.span
              {...fade(0)}
              className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-sm text-muted ring-1 ring-line"
            >
              <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
              Open to new roles
            </motion.span>

            <div className="mt-5 sm:mt-6">
              <h1
                className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
                aria-label="Hi, I'm Shivam Parashar"
              >
                <Words text="Hi, I'm" delay={0.1} />
                <Words text="Shivam Parashar" className="text-accent" delay={0.25} />
              </h1>
            </div>

            <motion.p {...fade(0.55)} className="mt-6 max-w-[46ch] text-lg text-muted sm:text-xl">
              Full-stack mobile and web developer. I build React Native and React apps end to end, from the
              Postgres schema to the Play Store release.
            </motion.p>

            <motion.div {...fade(0.7)} className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="#restaurant"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("restaurant");
                }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 sm:px-6 py-3.5 font-medium text-accent-ink shadow-[0_10px_24px_-10px_rgb(var(--accent))] transition-[transform,filter] duration-200 hover:brightness-110 active:scale-[0.98]"
              >
                See my work
                <span className="transition-transform duration-300 ease-out group-hover:translate-y-0.5">
                  <Icon name="arrowDown" className="h-4 w-4" />
                </span>
              </a>
              <a
                href={Resume}
                download="Shivam_Parashar_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-surface px-5 py-3.5 sm:px-6 font-medium text-ink ring-1 ring-line-strong transition-colors duration-200 hover:ring-ink"
              >
                Resume
                <Icon name="download" className="h-4 w-4" />
              </a>
              <span className="ml-1 hidden items-center sm:flex">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <Icon name="github" />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <Icon name="linkedin" />
                </a>
              </span>
            </motion.div>

            <motion.p {...fade(0.85)} className="mt-10 hidden text-[15px] text-faint sm:block">
              Software Engineer at Chemflo, previously React Native Developer at Tigbar.
            </motion.p>

            <motion.div
              {...fade(0.85)}
              className="mt-6 flex items-center gap-3 rounded-2xl bg-surface/95 p-3 pl-4 ring-1 ring-line sm:hidden"
            >
              <p className="min-w-0 flex-1 text-[13.5px] leading-snug text-muted">
                <span className="font-medium text-ink">Software Engineer at Chemflo</span>
                <br />
                previously React Native at Tigbar
              </p>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink active:scale-95"
              >
                <Icon name="github" className="h-[18px] w-[18px]" />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink active:scale-95"
              >
                <Icon name="linkedin" className="h-[18px] w-[18px]" />
              </a>
            </motion.div>
          </div>

          <div className="relative hidden justify-center lg:col-span-5 lg:flex">
            <div className="relative">
              <Photo size="[--s:300px] xl:[--s:340px]" parallax />
              <Badge className="-left-12 top-[34%]" delay={1.0} tint="bg-tint-mint">
                React Native
              </Badge>
              <Badge className="-right-10 top-[58%]" delay={1.15} tint="bg-tint-lilac">
                Supabase
              </Badge>
              <Badge className="bottom-2 -left-2" delay={1.3} tint="bg-tint-sun">
                React
              </Badge>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
