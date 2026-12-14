import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

type MotionRevealProps = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  delay = 0,
  y = 22,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-0.5"
    />
  );
};

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 640);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.24, ease: SMOOTH_EASE }}
          className="fixed right-5 bottom-5 z-40 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-obsidian-line bg-obsidian/90 px-4 text-xs font-semibold text-obsidian-ink shadow-stage backdrop-blur-md transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
