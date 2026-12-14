import React from "react";
import { Maximize2 } from "lucide-react";
import type { CompositionId } from "../utils/timeline";

type StudioHeaderProps = {
  activeComposition: CompositionId;
  onSelectComposition: (id: CompositionId) => void;
  onFullscreen: () => void;
};

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  activeComposition,
  onSelectComposition,
  onFullscreen,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1064px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#stage"
          className="font-display text-lg font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
        >
          The Rocket Design
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-secondary"
        >
          <button
            type="button"
            onClick={() => onSelectComposition("RocketShowreel")}
            aria-current={activeComposition === "RocketShowreel" ? "page" : undefined}
            className={`cursor-pointer py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet ${
              activeComposition === "RocketShowreel"
                ? "border-violet text-ink font-semibold"
                : "border-transparent hover:text-ink"
            }`}
          >
            Flagship Showreel
          </button>
          <button
            type="button"
            onClick={() => onSelectComposition("MotionHighlightReel")}
            aria-current={activeComposition === "MotionHighlightReel" ? "page" : undefined}
            className={`cursor-pointer py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet ${
              activeComposition === "MotionHighlightReel"
                ? "border-violet text-ink font-semibold"
                : "border-transparent hover:text-ink"
            }`}
          >
            Motion Highlight
          </button>
          <a
            href="#scenes"
            className="py-1 border-b-2 border-transparent hover:text-ink transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
          >
            Scene Index
          </a>
          <a
            href="#design-slots"
            className="py-1 border-b-2 border-transparent hover:text-ink transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
          >
            Design Slots
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onFullscreen}
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Fullscreen
          </button>
        </div>
      </div>
    </header>
  );
};
