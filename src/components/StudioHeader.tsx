import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { ScrollProgressBar } from "./MotionReveal";

export const NAV_SECTIONS = [
  { id: "hero", href: "#hero", label: "Showreel" },
  { id: "capabilities", href: "#capabilities", label: "Services" },
  { id: "works", href: "#works", label: "Portfolio" },
  { id: "scenes", href: "#scenes", label: "Scenes" },
  { id: "design-slots", href: "#design-slots", label: "Mockup Lab" },
] as const;

type StudioHeaderProps = {
  activeSection: string;
  isMuted: boolean;
  onToggleMute: () => void;
};

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  activeSection,
  isMuted,
  onToggleMute,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:text-obsidian focus:outline-2 focus:outline-offset-2 focus:outline-paper-card"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-obsidian-line/40 bg-obsidian/85 backdrop-blur-md">
        <div className="container-wide flex h-19 items-center justify-between gap-4 px-5 sm:px-8">
          {/* Left: Brand Mark Badge + Wordmark */}
          <a
            href="#hero"
            className="inline-flex min-h-10 shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-paper-card p-1">
              <img
                src="/assets/logo.png"
                alt="The Rocket Design mark"
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-obsidian-ink sm:text-lg">
              The Rocket Design
            </span>
          </a>

          {/* Center: Scroll-Spy Aware Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 lg:flex"
          >
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                    isActive
                      ? "bg-obsidian-surface text-lime"
                      : "text-obsidian-muted hover:text-obsidian-ink"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Sound Toggle + Primary CTA + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={!isMuted}
              aria-label={isMuted ? "Unmute showreel sound" : "Mute showreel sound"}
              className={`hidden h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:inline-flex ${
                !isMuted
                  ? "bg-obsidian-surface text-lime"
                  : "text-obsidian-muted hover:text-obsidian-ink"
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sound On</span>
                </>
              )}
            </button>

            <a
              href="#proposal"
              aria-current={activeSection === "proposal" ? "location" : undefined}
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-violet px-5 text-xs font-semibold text-obsidian-ink shadow-pill-glow transition-colors hover:bg-violet-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Contact Us
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-obsidian-line bg-obsidian-surface text-obsidian-ink transition-colors hover:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* GPU-Composited Scroll Progress Bar */}
        <ScrollProgressBar />

        {/* Animated Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-obsidian-line/50 bg-obsidian px-5 lg:hidden"
            >
              <div className="container-wide flex flex-col gap-1 py-4">
                {[...NAV_SECTIONS, { id: "proposal", href: "#proposal", label: "Contact Us" }].map(
                  (link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                          isActive
                            ? "bg-obsidian-surface text-lime"
                            : "text-obsidian-ink hover:bg-obsidian-surface"
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  }
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
