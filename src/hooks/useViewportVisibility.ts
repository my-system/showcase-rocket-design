import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether a DOM element is visible inside the viewport AND
 * the browser tab itself is active (not backgrounded/minimized).
 * Used to auto-pause videos when users scroll past them or switch tabs.
 */
export function useViewportVisibility(
  ref: RefObject<HTMLElement | null>,
  threshold: number = 0.25
): boolean {
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === "undefined" ? true : document.visibilityState === "visible"
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting && entry.intersectionRatio >= threshold);
      },
      {
        threshold: [0, threshold, 0.5],
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return inViewport && tabVisible;
}

/**
 * Scroll-spy hook that tracks which page section is currently closest
 * to the upper reading band so navigation highlights stay accurate.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const anchorY = window.innerHeight * 0.28;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return activeId;
}
