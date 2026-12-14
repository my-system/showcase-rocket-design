import React, { useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  RocketShowreel,
  type DesignSlotsInput,
} from "../remotion/compositions/RocketShowreel";
import { MotionHighlightReel } from "../remotion/compositions/MotionHighlightReel";
import {
  PLAYBACK_RATES,
  clampFrame,
  formatDurationSeconds,
  formatTimecode,
  getActiveChapter,
  getAdjacentChapterFrame,
  type CompositionMeta,
  type PlaybackRate,
} from "../utils/timeline";

type PlayerStageProps = {
  playerRef: React.RefObject<PlayerRef | null>;
  composition: CompositionMeta;
  seekRequest: { frame: number; nonce: number } | null;
  isPlaying: boolean;
  isMuted: boolean;
  isLooping: boolean;
  playbackRate: PlaybackRate;
  designSlots: DesignSlotsInput;
  onActiveChapterChange: (chapterId: string | null) => void;
  onPlayingChange: (playing: boolean) => void;
  onToggleMute: () => void;
  onToggleLoop: () => void;
  onPlaybackRateChange: (rate: PlaybackRate) => void;
  onFullscreen: () => void;
};

export const PlayerStage: React.FC<PlayerStageProps> = ({
  playerRef,
  composition,
  seekRequest,
  isPlaying,
  isMuted,
  isLooping,
  playbackRate,
  designSlots,
  onActiveChapterChange,
  onPlayingChange,
  onToggleMute,
  onToggleLoop,
  onPlaybackRateChange,
  onFullscreen,
}) => {
  const [displayFrame, setDisplayFrame] = useState(0);
  const latestFrameRef = useRef(0);
  const lastUiSyncRef = useRef(0);
  const lastChapterIdRef = useRef<string | null>(composition.chapters[0]?.id ?? null);

  const activeChapter = useMemo(
    () => getActiveChapter(composition.chapters, displayFrame),
    [composition.chapters, displayFrame]
  );

  // Reset local frame tracking when switching compositions
  useEffect(() => {
    latestFrameRef.current = 0;
    lastUiSyncRef.current = 0;
    setDisplayFrame(0);
    const firstChapterId = composition.chapters[0]?.id ?? null;
    lastChapterIdRef.current = firstChapterId;
    onActiveChapterChange(firstChapterId);
  }, [composition.id, composition.chapters, onActiveChapterChange]);

  // Apply external seek requests (e.g. clicking ChapterRail or Scene 06 preview)
  useEffect(() => {
    if (!seekRequest) return;
    const target = clampFrame(seekRequest.frame, composition.durationInFrames);
    latestFrameRef.current = target;
    setDisplayFrame(target);
    playerRef.current?.seekTo(target);
    const nextChapter = getActiveChapter(composition.chapters, target);
    const nextChapterId = nextChapter?.id ?? null;
    if (nextChapterId !== lastChapterIdRef.current) {
      lastChapterIdRef.current = nextChapterId;
      onActiveChapterChange(nextChapterId);
    }
  }, [seekRequest, composition.durationInFrames, composition.chapters, playerRef, onActiveChapterChange]);

  // Sync Remotion Player events with throttled UI updates (no 60Hz full-app re-renders)
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const handleFrameUpdate = (e: { detail: { frame: number } }) => {
      const nextFrame = e.detail.frame;
      latestFrameRef.current = nextFrame;

      const now = performance.now();
      if (now - lastUiSyncRef.current >= 80) {
        lastUiSyncRef.current = now;
        setDisplayFrame(nextFrame);
      }

      const chapter = getActiveChapter(composition.chapters, nextFrame);
      const chapterId = chapter?.id ?? null;
      if (chapterId !== lastChapterIdRef.current) {
        lastChapterIdRef.current = chapterId;
        onActiveChapterChange(chapterId);
      }
    };

    const handlePlay = () => onPlayingChange(true);
    const handlePause = () => {
      setDisplayFrame(latestFrameRef.current);
      onPlayingChange(false);
    };
    const handleEnded = () => {
      setDisplayFrame(latestFrameRef.current);
      if (!isLooping) onPlayingChange(false);
    };

    player.addEventListener("frameupdate", handleFrameUpdate);
    player.addEventListener("play", handlePlay);
    player.addEventListener("pause", handlePause);
    player.addEventListener("ended", handleEnded);

    return () => {
      player.removeEventListener("frameupdate", handleFrameUpdate);
      player.removeEventListener("play", handlePlay);
      player.removeEventListener("pause", handlePause);
      player.removeEventListener("ended", handleEnded);
    };
  }, [playerRef, composition.id, composition.chapters, isLooping, onActiveChapterChange, onPlayingChange]);

  // Sync mute state imperatively with Remotion Player
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    if (isMuted) {
      player.mute();
    } else {
      player.unmute();
    }
  }, [playerRef, isMuted, composition.id]);

  const seekImmediate = (frame: number) => {
    const target = clampFrame(frame, composition.durationInFrames);
    latestFrameRef.current = target;
    setDisplayFrame(target);
    playerRef.current?.seekTo(target);
    const nextChapter = getActiveChapter(composition.chapters, target);
    const nextChapterId = nextChapter?.id ?? null;
    if (nextChapterId !== lastChapterIdRef.current) {
      lastChapterIdRef.current = nextChapterId;
      onActiveChapterChange(nextChapterId);
    }
  };

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  };

  const handleStepFrame = (delta: number) => {
    playerRef.current?.pause();
    seekImmediate(latestFrameRef.current + delta);
  };

  const handleStepChapter = (direction: "prev" | "next") => {
    const target = getAdjacentChapterFrame(
      composition.chapters,
      latestFrameRef.current,
      direction,
      composition.fps
    );
    seekImmediate(target);
  };

  const handleRestart = () => {
    seekImmediate(0);
    playerRef.current?.play();
  };

  const progressPct =
    composition.durationInFrames > 1
      ? (displayFrame / (composition.durationInFrames - 1)) * 100
      : 0;

  const inputProps = useMemo(() => ({ designSlots }), [designSlots]);

  return (
    <section
      id="stage"
      aria-label="Animation stage"
      data-testid="remotion-stage"
      data-composition={composition.id}
      data-frame={displayFrame}
      data-playing={String(isPlaying)}
      className="mx-auto w-full max-w-[1000px]"
    >
      {/* 16:9 Cinema Frame */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-line-strong/80 bg-obsidian shadow-[0_24px_60px_-24px_rgba(20,20,22,0.28)]">
        <div className="aspect-video w-full">
          {composition.id === "RocketShowreel" ? (
            <Player
              key="RocketShowreel"
              ref={playerRef}
              component={RocketShowreel}
              inputProps={inputProps}
              durationInFrames={composition.durationInFrames}
              compositionWidth={composition.width}
              compositionHeight={composition.height}
              fps={composition.fps}
              playbackRate={playbackRate}
              loop={isLooping}
              autoPlay
              initiallyMuted
              clickToPlay
              controls={false}
              acknowledgeRemotionLicense
              style={{
                width: "100%",
                height: "100%",
                display: "block",
              }}
            />
          ) : (
            <Player
              key="MotionHighlightReel"
              ref={playerRef}
              component={MotionHighlightReel}
              durationInFrames={composition.durationInFrames}
              compositionWidth={composition.width}
              compositionHeight={composition.height}
              fps={composition.fps}
              playbackRate={playbackRate}
              loop={isLooping}
              autoPlay
              initiallyMuted
              clickToPlay
              controls={false}
              acknowledgeRemotionLicense
              style={{
                width: "100%",
                height: "100%",
                display: "block",
              }}
            />
          )}
        </div>
      </div>

      {/* Studio Transport & Scrubber Bar */}
      <div className="mt-3 rounded-xl border border-line bg-paper-card px-4 py-3.5 sm:px-5">
        {/* Scrubber Track with Chapter Tick Marks */}
        <div className="relative pb-1.5">
          <div className="relative flex h-4 items-center">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper-elevated">
              <div
                className="h-full bg-violet"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Chapter boundary markers */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2">
              {composition.chapters.slice(1).map((chapter) => {
                const leftPct = (chapter.from / composition.durationInFrames) * 100;
                return (
                  <span
                    key={chapter.id}
                    className="absolute top-0 h-3 w-px bg-line-strong"
                    style={{ left: `${leftPct}%` }}
                  />
                );
              })}
            </div>

            <input
              type="range"
              aria-label="Timeline scrubber"
              min={0}
              max={composition.durationInFrames - 1}
              value={displayFrame}
              onChange={(e) => seekImmediate(Number(e.target.value))}
              className="studio-scrubber absolute inset-0 m-0 h-4 w-full"
            />
          </div>

          {/* Active scene & frame metadata row */}
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <div className="flex min-w-0 items-center gap-2">
              <span className="font-mono font-semibold text-violet tabular-nums">
                {activeChapter ? activeChapter.code : "01"}
              </span>
              <span className="truncate font-medium text-ink">
                {activeChapter ? activeChapter.title : composition.name}
              </span>
              <span aria-hidden="true" className="hidden text-line-strong sm:inline">
                ·
              </span>
              <span className="hidden text-ink-muted sm:inline">
                {activeChapter?.surface ?? "Paper"} stage
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2 font-mono text-ink-secondary tabular-nums">
              <span className="font-semibold text-ink">
                {formatTimecode(displayFrame, composition.fps)}
              </span>
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
              <span>{formatTimecode(composition.durationInFrames - 1, composition.fps)}</span>
              <span aria-hidden="true" className="text-line-strong">
                ·
              </span>
              <span>
                f{String(displayFrame).padStart(4, "0")} / {composition.durationInFrames}
              </span>
            </div>
          </div>
        </div>

        {/* Transport Controls Row */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          {/* Left: Playback & Frame Navigation */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause animation" : "Play animation"}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-violet px-4 text-xs font-semibold text-white transition-colors hover:bg-violet-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart from frame 0"
              title="Restart from beginning"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />

            <button
              type="button"
              onClick={() => handleStepChapter("prev")}
              aria-label="Previous scene"
              title="Previous scene (Shift + Left)"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <SkipBack className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleStepFrame(-1)}
              aria-label="Step back 1 frame"
              title="Step -1 frame (Left Arrow)"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleStepFrame(1)}
              aria-label="Step forward 1 frame"
              title="Step +1 frame (Right Arrow)"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleStepChapter("next")}
              aria-label="Next scene"
              title="Next scene (Shift + Right)"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right: Speed, Audio, Loop, Fullscreen */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Playback speed"
              className="inline-flex items-center rounded-lg bg-paper-elevated p-1"
            >
              {PLAYBACK_RATES.map((rate) => {
                const active = playbackRate === rate;
                return (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => onPlaybackRateChange(rate)}
                    aria-pressed={active}
                    className={`h-8 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 font-mono text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-violet ${
                      active
                        ? "bg-paper-card text-ink shadow-xs"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {rate}×
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={!isMuted}
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                !isMuted
                  ? "border-violet/40 bg-violet-soft text-violet"
                  : "border-line bg-paper text-ink-secondary hover:border-line-strong hover:text-ink"
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  Sound Off
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Sound On
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleLoop}
              aria-pressed={isLooping}
              aria-label={isLooping ? "Disable loop" : "Enable loop"}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                isLooping
                  ? "border-ink/25 bg-paper-elevated text-ink"
                  : "border-line bg-paper text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
              {isLooping ? "Loop" : "Once"}
            </button>

            <button
              type="button"
              onClick={onFullscreen}
              aria-label="Enter fullscreen"
              title="Fullscreen (F)"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet sm:hidden"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Unboxed Technical Metadata Line */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-2 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono tabular-nums">
            <span>
              {composition.width}×{composition.height}
            </span>
            <span aria-hidden="true">·</span>
            <span>{composition.fps} fps</span>
            <span aria-hidden="true">·</span>
            <span>{formatDurationSeconds(composition.durationInFrames, composition.fps)}</span>
            <span aria-hidden="true">·</span>
            <span>{composition.bpm}</span>
            <span aria-hidden="true">·</span>
            <span>{composition.audioLabel}</span>
          </div>
          <div className="hidden items-center gap-x-2 text-xs text-ink-muted md:flex">
            <span>Space: Play/Pause</span>
            <span aria-hidden="true">·</span>
            <span>←/→: Frame</span>
            <span aria-hidden="true">·</span>
            <span>M: Sound</span>
            <span aria-hidden="true">·</span>
            <span>F: Fullscreen</span>
          </div>
        </div>
      </div>
    </section>
  );
};
