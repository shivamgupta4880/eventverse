"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pointer, story } from "@/lib/store";
import { scrollToId } from "@/lib/scroll";
import { useDeviceTier, useInView, useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import ScenePlaceholder from "@/components/ui/ScenePlaceholder";
import HeroSearch from "./HeroSearch";
import { StaticStory, StoryOverlay } from "./StoryPanels";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <ScenePlaceholder />,
});

function stepFromProgress(p: number) {
  const s = p * 3;
  if (s < 0.5) return 0;
  if (s < 1.5) return 1;
  if (s < 2.5) return 2;
  return 3;
}

/**
 * Sections 1 and 2: the 3D hero, then a short scroll story (220vh track).
 * Phones and reduced-motion users get a static image and the story as plain
 * cards instead, so nothing heavy loads and nothing moves.
 */
export default function Hero() {
  const reduce = usePrefersReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  const lite = reduce || small;
  const tier = useDeviceTier();
  const trackRef = useRef<HTMLElement>(null);
  const onScreen = useInView(trackRef, { rootMargin: "100px" });
  const [step, setStep] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);

  // Load three.js once the browser is idle (never on phones / reduced motion).
  useEffect(() => {
    if (lite) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setSceneReady(true), { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setSceneReady(true), 300);
    return () => window.clearTimeout(id);
  }, [lite]);

  // Scroll-driven story.
  useEffect(() => {
    if (lite || !trackRef.current) {
      story.progress = 0;
      setStep(0);
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to(story, {
        progress: 1,
        ease: "none",
        scrollTrigger: { trigger: trackRef.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
        onUpdate: () => setStep(stepFromProgress(story.progress)),
      });
    }, trackRef);
    return () => {
      ctx.revert();
      story.progress = 0;
    };
  }, [lite]);

  // Mouse parallax input.
  useEffect(() => {
    if (lite) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [lite]);

  const heroVisible = step === 0;
  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <>
      <section id="top" ref={trackRef} aria-labelledby="hero-heading" className={`relative ${lite ? "min-h-[100svh]" : "h-[220vh]"}`}>
        <div className={`${lite ? "relative min-h-[100svh]" : "sticky top-0 h-[100svh]"} overflow-hidden`}>
          <div className="absolute inset-0">
            {lite ? (
              <img src="hero-static.svg" alt="" className="h-full w-full object-cover" fetchPriority="high" />
            ) : sceneReady ? (
              <ErrorBoundary fallback={<ScenePlaceholder />}>
                <HeroScene tier={tier} reducedMotion={reduce} active={onScreen} />
              </ErrorBoundary>
            ) : (
              <ScenePlaceholder />
            )}
          </div>

          {/* Readability scrims */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:via-ink/70 lg:to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />

          <motion.div
            className={`${lite ? "relative min-h-[100svh]" : "absolute inset-0"} flex items-end pb-14 pt-24 lg:items-center lg:pb-0`}
            animate={{ opacity: heroVisible ? 1 : 0, y: heroVisible ? 0 : -24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            inert={!heroVisible}
            style={{ pointerEvents: heroVisible ? "auto" : "none" }}
          >
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <p className="eyebrow">Discover. Book. Experience.</p>
                <h1 id="hero-heading" className="mt-4 max-w-2xl font-display text-[40px] font-bold leading-[1.05] tracking-tight text-white sm:text-[64px]">
                  Tonight&apos;s best gigs in your city. <span className="text-gradient">Ticket in 10 seconds.</span>
                </h1>
                <p className="mt-4 max-w-xl text-base text-white/80 sm:text-xl">
                  Concerts, comedy, fests and meetups across India. Pay with UPI, get a QR ticket instantly.
                </p>
                <div className="mt-7">
                  <HeroSearch />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  <a
                    href="#events"
                    onClick={jump("events")}
                    className="inline-flex items-center gap-1.5 rounded font-semibold text-white hover:text-neon-cyan focus-visible:outline-2 focus-visible:outline-neon-cyan"
                  >
                    Explore events <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#organizers"
                    onClick={jump("organizers")}
                    className="rounded text-white/65 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-neon-cyan"
                  >
                    Hosting an event? Sell tickets free
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {!lite && <StoryOverlay step={step} />}

          {!lite && (
            <>
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-white/60 lg:flex"
                animate={{ opacity: heroVisible ? 1 : 0 }}
              >
                Scroll to see how it works
                <ChevronDown className="h-5 w-5 animate-bounce" />
              </motion.div>
              <AnimatePresence>
                {!heroVisible && (
                  <motion.a
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    href="#events"
                    onClick={jump("events")}
                    className="absolute bottom-5 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-ink focus-visible:outline-2 focus-visible:outline-neon-cyan sm:right-8"
                  >
                    Skip to events <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.a>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </section>
      {lite && <StaticStory />}
    </>
  );
}
