import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import CaseStudy from "./components/CaseStudy";
import Projects from "./components/Projects";
import Toolkit from "./components/Toolkit";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer, { BackToTop } from "./components/Footer";
import { ScrollTrigger, startSmoothScroll } from "./lib/scroll";

export default function App() {
  useEffect(() => {
    const stop = startSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      stop();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[80] -translate-y-20 rounded-full bg-accent px-4 py-2 text-accent-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <CaseStudy />
          <Projects />
          <Toolkit />
          <Journey />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
