import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Layers, Play } from "lucide-react";
import { useViewportVisibility } from "../hooks/useViewportVisibility";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;
const LINE_1_STATIC = ["Data,", "Story", "&"] as const;
const ROTATING_WORDS = ["Impact", "Motion", "Brand", "WebGL"] as const;
const LINE_2_WORDS = ["In", "One", "Studio"] as const;
const SUBTITLE_CHUNKS = [
  "Spatial data dashboards, brand identity systems,",
  "interactive WebGL websites, and 60fps motion reels—",
  "built under one roof with 100% economic IP ownership.",
] as const;

export const HeroAnimatedHeading: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isVisible = useViewportVisibility(containerRef, 0.2);
  const prefersReduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  // Rotate focal keyword smoothly only while hero is visible & motion allowed
  useEffect(() => {
    if (prefersReduced || !isVisible) return;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced, isVisible]);

  const activeWord = ROTATING_WORDS[wordIndex];

  return (
    <div ref={containerRef} className="mx-auto max-w-4xl">
      <h1
        id="studio-hero-heading"
        aria-label="Data, Story & Impact In One Studio"
        className="type-hero-title mx-auto mt-6 max-w-4xl text-obsidian-ink"
      >
        {/* Line 1: Staggered Masked Words + Zero-CLS Simultaneous Cross-Slide Keyword */}
        <span
          aria-hidden="true"
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:gap-x-3.5"
        >
          {LINE_1_STATIC.map((word, idx) => (
            <span
              key={word}
              className="inline-flex overflow-hidden py-1 -my-1"
            >
              <motion.span
                initial={
                  prefersReduced
                    ? { opacity: 1, y: "0%" }
                    : { opacity: 0, y: "100%" }
                }
                animate={{ opacity: 1, y: "0%" }}
                transition={{
                  duration: 0.52,
                  delay: 0.05 + idx * 0.07,
                  ease: SMOOTH_EASE,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}

          {/* Simultaneous overlap slot (never leaves an empty gap on desktop or mobile) */}
          <span className="kinetic-slot">
            <span className="invisible select-none" aria-hidden="true">
              Motion
            </span>

            {prefersReduced ? (
              <span className="kinetic-accent-word">Impact</span>
            ) : (
              <AnimatePresence initial={false}>
                <motion.span
                  key={activeWord}
                  initial={{ y: "95%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-95%", opacity: 0 }}
                  transition={{ duration: 0.42, ease: SMOOTH_EASE }}
                  className="kinetic-accent-word inline-block text-center"
                >
                  {activeWord}
                </motion.span>
              </AnimatePresence>
            )}
          </span>
        </span>

        {/* Line 2: Staggered Masked Words + Spring-Popped Brand Icon Badges */}
        <span
          aria-hidden="true"
          className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 sm:gap-x-3.5"
        >
          {LINE_2_WORDS.map((word, idx) => (
            <span
              key={word}
              className="inline-flex overflow-hidden py-1 -my-1"
            >
              <motion.span
                initial={
                  prefersReduced
                    ? { opacity: 1, y: "0%" }
                    : { opacity: 0, y: "100%" }
                }
                animate={{ opacity: 1, y: "0%" }}
                transition={{
                  duration: 0.52,
                  delay: 0.28 + idx * 0.07,
                  ease: SMOOTH_EASE,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}

          <motion.span
            initial={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.72, rotate: -10 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.48,
            }}
            className="inline-flex items-center -space-x-1.5"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-violet text-obsidian-ink shadow-pill-glow sm:h-12 sm:w-12">
              <Play className="h-4 w-4 fill-current" />
            </span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime text-obsidian sm:h-12 sm:w-12">
              <Layers className="h-4 w-4" />
            </span>
          </motion.span>
        </span>
      </h1>

      {/* Choreographed Multi-Phrase Subtitle Reveal */}
      <p className="type-hero-subtitle mx-auto mt-5 max-w-2xl text-obsidian-muted">
        {SUBTITLE_CHUNKS.map((chunk, idx) => (
          <motion.span
            key={chunk}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.44,
              delay: 0.44 + idx * 0.08,
              ease: SMOOTH_EASE,
            }}
            className="inline"
          >
            {chunk}
            {idx < SUBTITLE_CHUNKS.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </p>
    </div>
  );
};
