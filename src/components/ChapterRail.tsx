import React from "react";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import type { ChapterMarker } from "../utils/timeline";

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
  compositionName,
  onJumpToFrame,
}) => {
  return (
    <section id="scenes" aria-labelledby="scenes-heading" className="mt-24">
      <MotionReveal className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full bg-violet-soft px-4 py-1 text-xs font-semibold text-violet">
          Showreel Chapters
        </span>
        <h2
          id="scenes-heading"
          className="type-section-title mt-4 text-ink"
        >
          Jump To Any Scene
        </h2>
        <p className="type-section-subtitle mt-3 text-ink-secondary">
          Explore all {chapters.length} moments inside {compositionName}. Click any card to scroll straight to the stage and play that chapter.
        </p>
      </MotionReveal>

      <div className="cue-cards-grid mt-10">
        {chapters.map((chapter, idx) => {
          const isActive = chapter.id === activeChapterId;
          return (
            <MotionReveal key={chapter.id} delay={(idx % 3) * 0.05}>
              <button
                type="button"
                onClick={() => onJumpToFrame(chapter.from)}
                aria-current={isActive ? "step" : undefined}
                className={`group flex h-full w-full min-w-0 cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                  isActive
                    ? "bg-violet text-obsidian-ink shadow-active-card"
                    : "border border-line/80 bg-paper-card text-ink shadow-card hover:border-violet/40"
                }`}
              >
                <div>
                  <h3
                    className={`type-card-title ${
                      isActive
                        ? "text-obsidian-ink"
                        : "text-ink group-hover:text-violet"
                    }`}
                  >
                    {chapter.title}
                  </h3>

                  <p
                    className={`type-caption mt-2 ${
                      isActive ? "text-obsidian-muted" : "text-ink-secondary"
                    }`}
                  >
                    {chapter.description}
                  </p>
                </div>

                <div
                  className={`mt-5 flex items-center justify-start border-t pt-3.5 text-xs font-semibold ${
                    isActive
                      ? "border-obsidian-ink/15 text-obsidian-ink"
                      : "border-line text-ink-muted group-hover:text-violet"
                  }`}
                >
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    {isActive ? (isPlaying ? "Playing now" : "Current scene") : "Jump to scene"}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
};
