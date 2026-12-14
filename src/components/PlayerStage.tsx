import React, { useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import {
  RocketShowreel,
  type DesignSlotsInput,
} from "../remotion/compositions/RocketShowreel";
import { MotionHighlightReel } from "../remotion/compositions/MotionHighlightReel";
import { useViewportVisibility } from "../hooks/useViewportVisibility";
import {
  clampFrame,
  getActiveChapter,
  type CompositionMeta,
} from "../utils/timeline";

type PlayerStageProps = {
  playerRef: React.RefObject<PlayerRef | null>;
  composition: CompositionMeta;
  seekRequest: { frame: number; nonce: number } | null;
  isPlaying: boolean;
  isMuted: boolean;
  designSlots: DesignSlotsInput;
  onActiveChapterChange: (chapterId: string | null) => void;
  onFrameSync?: (frame: number) => void;
  onPlayingChange: (playing: boolean) => void;
};

export const PlayerStage: React.FC<PlayerStageProps> = ({
  playerRef,
  composition,
  seekRequest,
  isPlaying,
  isMuted,
  designSlots,
  onActiveChapterChange,
  onFrameSync,
  onPlayingChange,
}) => {
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const isStageVisible = useViewportVisibility(stageContainerRef, 0.25);

  const [displayFrame, setDisplayFrame] = useState(0);
  const latestFrameRef = useRef(0);
  const lastUiSyncRef = useRef(0);
  const lastChapterIdRef = useRef<string | null>(composition.chapters[0]?.id ?? null);
  const autoPausedByVisibilityRef = useRef(false);

  // Auto-pause Remotion Showreel when scrolled out of viewport or browser tab hidden,
  // and resume smoothly when returning into view (respecting manual user pauses).
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    if (!isStageVisible) {
      if (player.isPlaying()) {
        autoPausedByVisibilityRef.current = true;
        player.pause();
      }
      return;
    }

    if (autoPausedByVisibilityRef.current) {
      autoPausedByVisibilityRef.current = false;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        player.play();
      }
    }
  }, [isStageVisible, playerRef, composition.id]);

  useEffect(() => {
    latestFrameRef.current = 0;
    lastUiSyncRef.current = 0;
    autoPausedByVisibilityRef.current = false;
    setDisplayFrame(0);
    onFrameSync?.(0);
    const firstChapterId = composition.chapters[0]?.id ?? null;
    lastChapterIdRef.current = firstChapterId;
    onActiveChapterChange(firstChapterId);
  }, [composition.id, composition.chapters, onActiveChapterChange, onFrameSync]);

  useEffect(() => {
    if (!seekRequest) return;
    autoPausedByVisibilityRef.current = false;
    const target = clampFrame(seekRequest.frame, composition.durationInFrames);
    latestFrameRef.current = target;
    setDisplayFrame(target);
    onFrameSync?.(target);
    playerRef.current?.seekTo(target);
    const nextChapter = getActiveChapter(composition.chapters, target);
    const nextChapterId = nextChapter?.id ?? null;
    if (nextChapterId !== lastChapterIdRef.current) {
      lastChapterIdRef.current = nextChapterId;
      onActiveChapterChange(nextChapterId);
    }
  }, [
    seekRequest,
    composition.durationInFrames,
    composition.chapters,
    playerRef,
    onActiveChapterChange,
    onFrameSync,
  ]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const handleFrameUpdate = (e: { detail: { frame: number } }) => {
      const nextFrame = e.detail.frame;
      latestFrameRef.current = nextFrame;

      const now = performance.now();
      if (now - lastUiSyncRef.current >= 90) {
        lastUiSyncRef.current = now;
        setDisplayFrame(nextFrame);
        onFrameSync?.(nextFrame);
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
      onFrameSync?.(latestFrameRef.current);
      onPlayingChange(false);
    };

    player.addEventListener("frameupdate", handleFrameUpdate);
    player.addEventListener("play", handlePlay);
    player.addEventListener("pause", handlePause);

    return () => {
      player.removeEventListener("frameupdate", handleFrameUpdate);
      player.removeEventListener("play", handlePlay);
      player.removeEventListener("pause", handlePause);
    };
  }, [
    playerRef,
    composition.id,
    composition.chapters,
    onActiveChapterChange,
    onFrameSync,
    onPlayingChange,
  ]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    if (isMuted) {
      player.mute();
    } else {
      player.unmute();
    }
  }, [playerRef, isMuted, composition.id]);

  const inputProps = useMemo(() => ({ designSlots }), [designSlots]);

  return (
    <div
      ref={stageContainerRef}
      id="stage"
      aria-label="Live 60fps Showreel Cinema Stage"
      data-testid="remotion-stage"
      data-composition={composition.id}
      data-frame={displayFrame}
      data-playing={String(isPlaying)}
      data-visible={String(isStageVisible)}
      className="min-w-0 rounded-3xl border border-line/80 bg-paper-card p-3 text-ink shadow-stage sm:p-4"
    >
      {/* 16:9 Cinema Frame */}
      <div className="relative w-full overflow-hidden rounded-2xl bg-obsidian">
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
              loop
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
              loop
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
    </div>
  );
};
