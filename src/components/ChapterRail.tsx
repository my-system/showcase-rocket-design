import React from "react";
import {
  formatDurationSeconds,
  formatTimecode,
  type ChapterMarker,
} from "../utils/timeline";

type ChapterRailProps = {
  chapters: ChapterMarker[];
  activeChapterId: string | null;
  isPlaying: boolean;
  fps: number;
  compositionName: string;
  onJumpToFrame: (frame: number) => void;
};

export const ChapterRail: React.FC<ChapterRailProps> = ({
  chapters,
  activeChapterId,
  isPlaying,
  fps,
  compositionName,
  onJumpToFrame,
}) => {
  return (
    <section id="scenes" aria-labelledby="scenes-heading" className="mt-12">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between border-b border-line pb-4">
        <div>
          <h2
            id="scenes-heading"
            className="font-display text-2xl font-bold tracking-tight text-ink"
          >
            Scene Breakdown
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Jump directly to any beat-locked chapter in {compositionName}.
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-ink-muted">
          {chapters.length} chapters
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeChapterId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onJumpToFrame(chapter.from)}
              aria-current={isActive ? "step" : undefined}
              className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                isActive
                  ? "border-violet bg-paper-card shadow-[0_12px_28px_-16px_rgba(96,20,196,0.28)]"
                  : "border-line bg-paper-card hover:border-line-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums text-ink-muted">
                  <span className={isActive ? "font-semibold text-violet" : "text-ink-muted"}>
                    {chapter.code} · {chapter.surface}
                  </span>
                  <span>
                    {formatTimecode(chapter.from, fps)} ({formatDurationSeconds(chapter.duration, fps)})
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-base font-bold tracking-tight text-ink group-hover:text-violet transition-colors">
                  {chapter.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {chapter.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-xs font-mono tabular-nums text-ink-muted">
                <span>
                  Frames {chapter.from}–{chapter.from + chapter.duration - 1}
                </span>
                <span className={isActive ? "font-semibold text-violet" : "group-hover:text-ink"}>
                  {isActive ? (isPlaying ? "Playing" : "Current") : "Jump →"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
