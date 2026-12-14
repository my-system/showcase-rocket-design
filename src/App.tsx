import { useCallback, useEffect, useRef, useState } from "react";
import type { PlayerRef } from "@remotion/player";
import { StudioHeader } from "./components/StudioHeader";
import { PlayerStage } from "./components/PlayerStage";
import { ChapterRail } from "./components/ChapterRail";
import { DesignSlotsPanel } from "./components/DesignSlotsPanel";
import type { DesignSlotsInput } from "./remotion/compositions/RocketShowreel";
import {
  COMPOSITIONS,
  getAdjacentChapterFrame,
  type CompositionId,
  type PlaybackRate,
} from "./utils/timeline";

const SCENE06_PREVIEW_FRAME = 1018;

export default function App() {
  const playerRef = useRef<PlayerRef | null>(null);
  const [compositionId, setCompositionId] = useState<CompositionId>("RocketShowreel");
  const [activeChapterId, setActiveChapterId] = useState<string | null>(
    COMPOSITIONS.RocketShowreel.chapters[0]?.id ?? null
  );
  const [seekRequest, setSeekRequest] = useState<{ frame: number; nonce: number } | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLooping, setIsLooping] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1);
  const [designSlots, setDesignSlots] = useState<DesignSlotsInput>({
    brandIdentity: null,
    pitchDeck: null,
    companyProfile: null,
  });

  const composition = COMPOSITIONS[compositionId];

  const triggerSeek = useCallback((frame: number) => {
    setSeekRequest({ frame, nonce: Date.now() + Math.random() });
  }, []);

  const handleSelectComposition = useCallback((id: CompositionId) => {
    setCompositionId(id);
    setActiveChapterId(COMPOSITIONS[id].chapters[0]?.id ?? null);
    setSeekRequest(null);
    setIsPlaying(true);
  }, []);

  const handleJumpToChapter = useCallback(
    (frame: number) => {
      triggerSeek(frame);
      playerRef.current?.play();
      document.getElementById("stage")?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    },
    [triggerSeek]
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
    if (compositionId !== "RocketShowreel") {
      setCompositionId("RocketShowreel");
      setTimeout(() => {
        triggerSeek(SCENE06_PREVIEW_FRAME);
        playerRef.current?.play();
      }, 60);
    } else {
      triggerSeek(SCENE06_PREVIEW_FRAME);
      playerRef.current?.play();
    }
    document.getElementById("stage")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [compositionId, triggerSeek]);

  // Global keyboard shortcuts for studio transport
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
    <div className="min-h-screen bg-paper text-ink">
      <StudioHeader
        activeComposition={compositionId}
        onSelectComposition={handleSelectComposition}
        onFullscreen={handleFullscreen}
      />

      <main className="mx-auto max-w-[1320px] px-5 pt-5 pb-20 sm:px-8">
        {/* Compact Studio Title & Reel Switcher Bar aligned to stage width */}
        <div className="mx-auto mb-4 flex max-w-[1000px] flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-[28px] text-balance">
              {composition.name}
            </h1>
            <p className="mt-0.5 text-sm text-ink-secondary">
              {composition.subtitle}
            </p>
          </div>

          {/* Interactive Composition Switcher */}
          <div
            role="tablist"
            aria-label="Select animation composition"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-paper-elevated p-1 md:self-auto"
          >
            {(["RocketShowreel", "MotionHighlightReel"] as CompositionId[]).map((id) => {
              const meta = COMPOSITIONS[id];
              const active = compositionId === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleSelectComposition(id)}
                  className={`h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-violet ${
                    active
                      ? "bg-paper-card text-ink shadow-xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {meta.shortLabel}{" "}
                  <span className="font-mono font-normal text-ink-muted">
                    ({Math.round(meta.durationInFrames / meta.fps)}s)
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Remotion 60fps Player Stage */}
        <PlayerStage
          playerRef={playerRef}
          composition={composition}
          seekRequest={seekRequest}
          isPlaying={isPlaying}
          isMuted={isMuted}
          isLooping={isLooping}
          playbackRate={playbackRate}
          designSlots={designSlots}
          onActiveChapterChange={setActiveChapterId}
          onPlayingChange={setIsPlaying}
          onToggleMute={() => setIsMuted((prev) => !prev)}
          onToggleLoop={() => setIsLooping((prev) => !prev)}
          onPlaybackRateChange={setPlaybackRate}
          onFullscreen={handleFullscreen}
        />

        {/* Beat-Locked Chapter Breakdown */}
        <div className="mx-auto max-w-[1000px]">
          <ChapterRail
            chapters={composition.chapters}
            activeChapterId={activeChapterId}
            isPlaying={isPlaying}
            fps={composition.fps}
            compositionName={composition.name}
            onJumpToFrame={handleJumpToChapter}
          />

          {/* Live Scene 06 Modular Artboard Tester */}
          <DesignSlotsPanel
            designSlots={designSlots}
            onUploadSlot={handleUploadSlot}
            onClearSlot={handleClearSlot}
            onResetAll={handleResetAllSlots}
            onPreviewScene06={handlePreviewScene06}
          />
        </div>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-[1000px] flex-col gap-2 px-5 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>The Rocket Design — Remotion 60fps Showreel Studio</span>
          <span>Live browser playback powered by @remotion/player</span>
        </div>
      </footer>
    </div>
  );
}
