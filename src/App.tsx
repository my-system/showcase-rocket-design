/* Hallmark · macrostructure: fluted-violet-canopy-showcase · theme: rocket-logo-violet-lime · genre: creative-engineering-studio
 * pre-emit critique: P5 H5 E5 S5 R4 V5
 * slop test: pass / 0 failed gates
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { PlayerRef } from "@remotion/player";
import { MotionConfig, motion } from "motion/react";
import { ArrowRight, Film, Sparkles } from "lucide-react";
import { StudioHeader } from "./components/StudioHeader";
import { HeroAnimatedHeading } from "./components/HeroAnimatedHeading";
import { PlayerStage } from "./components/PlayerStage";
import { StudioWorksVault } from "./components/StudioWorksVault";
import { ChapterRail } from "./components/ChapterRail";
import { DesignSlotsPanel } from "./components/DesignSlotsPanel";
import { ProposalInquirySection } from "./components/ProposalInquirySection";
import { BackToTopButton } from "./components/MotionReveal";
import { useActiveSection } from "./hooks/useViewportVisibility";
import type { DesignSlotsInput } from "./remotion/compositions/RocketShowreel";
import {
  COMPOSITIONS,
  getActiveChapter,
  getAdjacentChapterFrame,
  type CompositionId,
} from "./utils/timeline";

const SCENE06_PREVIEW_FRAME = 1018;
const TRACKED_SECTIONS = [
  "hero",
  "capabilities",
  "works",
  "scenes",
  "design-slots",
  "proposal",
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const playerRef = useRef<PlayerRef | null>(null);
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  const [compositionId, setCompositionId] = useState<CompositionId>("RocketShowreel");
  const [activeChapterId, setActiveChapterId] = useState<string | null>(
    COMPOSITIONS.RocketShowreel.chapters[0]?.id ?? null
  );
  const [syncedFrame, setSyncedFrame] = useState(0);
  const [seekRequest, setSeekRequest] = useState<{ frame: number; nonce: number } | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [designSlots, setDesignSlots] = useState<DesignSlotsInput>({
    brandIdentity: null,
    pitchDeck: null,
    companyProfile: null,
  });

  const composition = COMPOSITIONS[compositionId];
  const activeChapter =
    composition.chapters.find((c) => c.id === activeChapterId) ??
    getActiveChapter(composition.chapters, syncedFrame) ??
    composition.chapters[0];

  const triggerSeek = useCallback((frame: number) => {
    setSeekRequest({ frame, nonce: Date.now() + Math.random() });
  }, []);

  const handleSelectComposition = useCallback((id: CompositionId) => {
    setCompositionId(id);
    setActiveChapterId(COMPOSITIONS[id].chapters[0]?.id ?? null);
    setSyncedFrame(0);
    setSeekRequest(null);
    setIsPlaying(true);
  }, []);

  const handleJumpToChapter = useCallback(
    (frame: number) => {
      triggerSeek(frame);
      document.getElementById("stage")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      window.setTimeout(() => {
        playerRef.current?.play();
      }, 220);
    },
    [triggerSeek]
  );

  const handleNextSceneCard = useCallback(() => {
    const nextFrame = getAdjacentChapterFrame(
      composition.chapters,
      syncedFrame,
      "next",
      composition.fps
    );
    triggerSeek(nextFrame);
    playerRef.current?.play();
  }, [composition.chapters, composition.fps, syncedFrame, triggerSeek]);

  const handleOpenWorkInShowreel = useCallback(
    (frame: number, targetComposition: CompositionId = "RocketShowreel") => {
      document.getElementById("stage")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      if (compositionId !== targetComposition) {
        setCompositionId(targetComposition);
        window.setTimeout(() => {
          triggerSeek(frame);
          playerRef.current?.play();
        }, 260);
      } else {
        window.setTimeout(() => {
          triggerSeek(frame);
          playerRef.current?.play();
        }, 220);
      }
    },
    [compositionId, triggerSeek]
  );

  const handleFullscreen = useCallback(() => {
    playerRef.current?.requestFullscreen();
  }, []);

  const handleUploadSlot = useCallback(
    (key: keyof DesignSlotsInput, dataUrl: string) => {
      setDesignSlots((prev) => ({ ...prev, [key]: dataUrl }));
    },
    []
  );

  const handleClearSlot = useCallback((key: keyof DesignSlotsInput) => {
    setDesignSlots((prev) => ({ ...prev, [key]: null }));
  }, []);

  const handleResetAllSlots = useCallback(() => {
    setDesignSlots({
      brandIdentity: null,
      pitchDeck: null,
      companyProfile: null,
    });
  }, []);

  const handlePreviewScene06 = useCallback(() => {
    handleOpenWorkInShowreel(SCENE06_PREVIEW_FRAME, "RocketShowreel");
  }, [handleOpenWorkInShowreel]);

  // Global keyboard shortcuts for studio transport (disabled inside form inputs)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const player = playerRef.current;
      if (!player) return;

      if (event.code === "Space") {
        event.preventDefault();
        if (player.isPlaying()) {
          player.pause();
        } else {
          player.play();
        }
      } else if (event.code === "ArrowRight") {
        event.preventDefault();
        const current = player.getCurrentFrame();
        if (event.shiftKey) {
          triggerSeek(
            getAdjacentChapterFrame(
              composition.chapters,
              current,
              "next",
              composition.fps
            )
          );
        } else {
          player.pause();
          triggerSeek(current + 1);
        }
      } else if (event.code === "ArrowLeft") {
        event.preventDefault();
        const current = player.getCurrentFrame();
        if (event.shiftKey) {
          triggerSeek(
            getAdjacentChapterFrame(
              composition.chapters,
              current,
              "prev",
              composition.fps
            )
          );
        } else {
          player.pause();
          triggerSeek(current - 1);
        }
      } else if (event.key.toLowerCase() === "m") {
        setIsMuted((prev) => !prev);
      } else if (event.key.toLowerCase() === "f") {
        handleFullscreen();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [composition.chapters, composition.fps, handleFullscreen, triggerSeek]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <StudioHeader
          activeSection={activeSection}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted((prev) => !prev)}
        />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {/* ============================================================ */}
          {/* FLUTED DARK BRAND-VIOLET HERO CANOPY + 3-PANEL FLOATING STAGE */}
          {/* ============================================================ */}
          <section
            id="hero"
            aria-labelledby="studio-hero-heading"
            className="fluted-canopy overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20"
          >
            {/* Centered Hero Copy Stack (Golden Ratio H1 / Subtitle Scale) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: SMOOTH_EASE }}
              className="container-wide relative z-10 px-5 text-center sm:px-8"
            >
              <div className="canopy-glass mx-auto inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium text-obsidian-muted">
                <span className="hidden sm:inline">Creative &amp; Engineering Studio</span>
                <span className="sm:hidden">Creative Studio</span>
                <span aria-hidden="true" className="text-obsidian-line">
                  ·
                </span>
                <span className="font-semibold text-lime">The Rocket Design</span>
              </div>

              <HeroAnimatedHeading />

              {/* Signature Pill CTA with Circular White Arrow */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#proposal"
                  className="inline-flex items-center gap-3 rounded-full bg-violet py-1.5 pr-1.5 pl-6 text-sm font-semibold text-obsidian-ink shadow-pill-glow transition-colors hover:bg-violet-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  <span>Start a Project</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper-card text-violet">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href="#works"
                  className="canopy-glass inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-obsidian-ink transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  <Film className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Portfolio</span>
                </a>
              </div>
            </motion.div>

            {/* 3-Panel Floating Showcase Triptych over Angled White Bridge */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.12, ease: SMOOTH_EASE }}
              className="container-wide relative z-10 mt-12 px-5 sm:px-8"
            >
              <div className="hero-triptych-grid">
                {/* LEFT FLOATING WHITE CARD: Verified Studio Telemetry & Reel Selector */}
                <div className="flex flex-col gap-3">
                  <div className="rounded-3xl border border-line/80 bg-paper-card p-5 text-ink shadow-stage">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-semibold text-ink">
                          Studio Capacity
                        </div>
                        <div className="mt-0.5 text-xs text-ink-muted">
                          Verified Deliverables
                        </div>
                      </div>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-soft text-violet">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="type-feature-title text-violet tabular-nums">
                        04 Pillars
                      </span>
                      <span className="rounded-full bg-violet px-2.5 py-0.5 text-xs font-semibold text-paper-card">
                        100% IP
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-ink-muted">
                      38 Indonesian Provinces · 60 FPS Live
                    </div>

                    <div
                      role="tablist"
                      aria-label="Select studio showreel composition"
                      className="mt-4 flex flex-col gap-1.5 border-t border-line pt-3.5"
                    >
                      {(["RocketShowreel", "MotionHighlightReel"] as CompositionId[]).map(
                        (id) => {
                          const meta = COMPOSITIONS[id];
                          const active = compositionId === id;
                          return (
                            <button
                              key={id}
                              role="tab"
                              type="button"
                              aria-selected={active}
                              onClick={() => handleSelectComposition(id)}
                              className={`flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                                active
                                  ? "bg-violet text-paper-card"
                                  : "bg-paper text-ink-secondary hover:bg-violet-soft hover:text-violet"
                              }`}
                            >
                              <span className="truncate">{meta.name}</span>
                              <span className="shrink-0 tabular-nums">
                                {Math.round(meta.durationInFrames / meta.fps)}s
                              </span>
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>

                {/* CENTER HERO MONOLITH: Auto-Pausing Live 60fps Remotion Player */}
                <PlayerStage
                  playerRef={playerRef}
                  composition={composition}
                  seekRequest={seekRequest}
                  isPlaying={isPlaying}
                  isMuted={isMuted}
                  designSlots={designSlots}
                  onActiveChapterChange={setActiveChapterId}
                  onFrameSync={setSyncedFrame}
                  onPlayingChange={setIsPlaying}
                />

                {/* RIGHT FLOATING FROSTED GLASS CARD: Active Scene Summary */}
                <div className="canopy-glass rounded-3xl p-5 text-obsidian-ink shadow-stage">
                  <div className="text-xs font-medium text-obsidian-muted">
                    Scene {activeChapter?.code ?? "01"}
                  </div>

                  <div className="type-card-title mt-2 text-obsidian-ink">
                    {activeChapter?.title ?? composition.name}
                  </div>

                  <p className="type-caption mt-2 text-obsidian-muted">
                    {activeChapter?.description ?? composition.subtitle}
                  </p>

                  <div className="mt-5 flex items-center justify-end border-t border-obsidian-ink/15 pt-4">
                    <button
                      type="button"
                      onClick={handleNextSceneCard}
                      aria-label="Jump to next scene"
                      title="Next scene"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-paper-card text-violet transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Signature Angled Light Architectural Bridge */}
            <div className="canopy-bridge" aria-hidden="true" />
          </section>

          {/* ============================================================ */}
          {/* CRISP LIGHT LOWER SECTIONS                                   */}
          {/* ============================================================ */}
          <div className="container-stage px-5 pt-10 pb-24 sm:px-8">
            <StudioWorksVault onOpenInShowreel={handleOpenWorkInShowreel} />

            <ChapterRail
              chapters={composition.chapters}
              activeChapterId={activeChapterId}
              isPlaying={isPlaying}
              fps={composition.fps}
              compositionName={composition.name}
              onJumpToFrame={handleJumpToChapter}
            />

            <DesignSlotsPanel
              designSlots={designSlots}
              onUploadSlot={handleUploadSlot}
              onClearSlot={handleClearSlot}
              onResetAll={handleResetAllSlots}
              onPreviewScene06={handlePreviewScene06}
            />

            <ProposalInquirySection />
          </div>
        </main>

        {/* Deep Nocturnal Brand-Violet Footer */}
        <footer className="fluted-canopy border-t border-obsidian-line/50 text-obsidian-ink">
          <div className="container-stage px-5 py-12 sm:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-obsidian-ink/15 pb-8 md:flex-row md:items-center">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-card p-1.5">
                  <img
                    src="/assets/logo.png"
                    alt="The Rocket Design logo"
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                </span>
                <div>
                  <div className="type-card-title text-obsidian-ink">
                    The Rocket Design
                  </div>
                  <div className="type-caption text-lime">
                    Bangun karya yang tak terlupakan · Indonesia &amp; Remote-Ready
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                <a
                  href="mailto:hello@therocketdesign.com"
                  className="inline-flex min-h-10 items-center text-obsidian-ink underline decoration-obsidian-line underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  hello@therocketdesign.com
                </a>
                <a
                  href="https://wa.me/6282259709316"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center text-obsidian-ink underline decoration-obsidian-line underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  0822-5970-9316
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 text-xs text-obsidian-muted sm:flex-row sm:items-center sm:justify-between">
              <span>The Rocket Design — Interactive 60fps Showreel Studio</span>
              <span>Web Development · Dashboard &amp; Data · Motion · Brand · Pitch Deck · Infographic</span>
            </div>
          </div>
        </footer>

        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
