export type CompositionId = "RocketShowreel" | "MotionHighlightReel";

export type ChapterMarker = {
  id: string;
  code: string;
  title: string;
  description: string;
  from: number;
  duration: number;
  surface: "Paper" | "Obsidian";
};

export type CompositionMeta = {
  id: CompositionId;
  name: string;
  shortLabel: string;
  subtitle: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  bpm: string;
  audioLabel: string;
  chapters: ChapterMarker[];
};

export const ROCKET_SHOWREEL_CHAPTERS: ChapterMarker[] = [
  {
    id: "scene01",
    code: "01",
    title: "Hook — Data. Story. Impact.",
    description: "Kinetic typewriter opening and editorial cadence.",
    from: 0,
    duration: 150,
    surface: "Paper",
  },
  {
    id: "scene02",
    code: "02",
    title: "Brand Ignition",
    description: "The Rocket Design mark lockup synced to the 5.20s splash cue.",
    from: 150,
    duration: 162,
    surface: "Paper",
  },
  {
    id: "scene03",
    code: "03",
    title: "Contrast Slash & Wipe",
    description: "Multi-vendor friction vs. one cohesive studio team.",
    from: 312,
    duration: 168,
    surface: "Obsidian",
  },
  {
    id: "scene04",
    code: "04",
    title: "Studio Metrics & Orb",
    description: "Tactile 3D glass orb with 04× pillars, 38 Prov, 60 FPS, 100% IP.",
    from: 480,
    duration: 150,
    surface: "Paper",
  },
  {
    id: "scene05",
    code: "05",
    title: "01 Decode — Nusantara Pulse 3D",
    description: "Main drop with SVG data conduits and spatial BI HUD cards.",
    from: 630,
    duration: 343,
    surface: "Obsidian",
  },
  {
    id: "scene06",
    code: "06",
    title: "02 Shape — Modular Design Slots",
    description: "Fanned 3D Swiss artboards, Pantone swatches, and Bézier curve.",
    from: 973,
    duration: 286,
    surface: "Paper",
  },
  {
    id: "scene07",
    code: "07",
    title: "03 Build — Web & 3D Triptych",
    description: "Coverflow carousel (Waroeng Kopi, KalaNikah) & Obsidian accordion.",
    from: 1259,
    duration: 514,
    surface: "Paper",
  },
  {
    id: "scene08",
    code: "08",
    title: "04 Amplify — Chibi Rig & Reels",
    description: "3D mobile reel wall, 6-pose Chibi character rig, and beat-sync cuts.",
    from: 1773,
    duration: 541,
    surface: "Obsidian",
  },
  {
    id: "scene09",
    code: "09",
    title: "Act IV Finale",
    description: "Closing statement lockup fading cleanly back to Studio Paper.",
    from: 2314,
    duration: 206,
    surface: "Paper",
  },
];

export const MOTION_HIGHLIGHT_CHAPTERS: ChapterMarker[] = [
  {
    id: "intro",
    code: "01",
    title: "Motion Intro",
    description: "High-energy opening synced to the 1.90s peak drop.",
    from: 0,
    duration: 114,
    surface: "Obsidian",
  },
  {
    id: "eduReels",
    code: "02",
    title: "3D Educational Reels",
    description: "Three-phone showcase featuring BPJS, Gemini, and Silika clips.",
    from: 114,
    duration: 286,
    surface: "Obsidian",
  },
  {
    id: "hostSpotlight",
    code: "03",
    title: "Chibi 6-Pose Spotlight",
    description: "Full rig cycling Explain, Serious, Think, Surprise, Shush, Smile.",
    from: 400,
    duration: 300,
    surface: "Obsidian",
  },
  {
    id: "hypeCuts",
    code: "04",
    title: "3D & WebGL Beat Cuts",
    description: "Rapid beat-locked cuts across Advan 3D, Nusa Meridian, Zero Hour.",
    from: 700,
    duration: 182,
    surface: "Obsidian",
  },
  {
    id: "outro",
    code: "05",
    title: "Studio CTA Outro",
    description: "Drums-out transition into The Rocket Design closing mark.",
    from: 882,
    duration: 198,
    surface: "Paper",
  },
];

export const COMPOSITIONS: Record<CompositionId, CompositionMeta> = {
  RocketShowreel: {
    id: "RocketShowreel",
    name: "Flagship Showreel",
    shortLabel: "RocketShowreel",
    subtitle: "9-scene flagship studio reel synced to 125.91 BPM deep tech mix.",
    fps: 60,
    width: 1920,
    height: 1080,
    durationInFrames: 2520,
    bpm: "125.91 BPM",
    audioLabel: "Master Mix 48kHz",
    chapters: ROCKET_SHOWREEL_CHAPTERS,
  },
  MotionHighlightReel: {
    id: "MotionHighlightReel",
    name: "Motion Highlight Reel",
    shortLabel: "MotionHighlightReel",
    subtitle: "18-second cut highlighting 3D mobile reels and the 6-pose Chibi rig.",
    fps: 60,
    width: 1920,
    height: 1080,
    durationInFrames: 1080,
    bpm: "125.91 BPM",
    audioLabel: "Motion Reel Mix",
    chapters: MOTION_HIGHLIGHT_CHAPTERS,
  },
};

export const PLAYBACK_RATES = [0.5, 1, 1.5, 2] as const;
export type PlaybackRate = (typeof PLAYBACK_RATES)[number];

export function clampFrame(frame: number, totalFrames: number): number {
  if (!Number.isFinite(frame) || totalFrames <= 1) return 0;
  return Math.max(0, Math.min(Math.floor(frame), totalFrames - 1));
}

export function formatTimecode(frame: number, fps: number): string {
  const safeFps = Math.max(1, Math.round(fps));
  const safeFrame = Math.max(0, Math.floor(Number.isFinite(frame) ? frame : 0));
  const totalSeconds = Math.floor(safeFrame / safeFps);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const remFrames = safeFrame % safeFps;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(
    remFrames
  ).padStart(2, "0")}`;
}

export function formatDurationSeconds(frames: number, fps: number): string {
  const safeFps = Math.max(1, fps);
  const safeFrames = Math.max(0, frames);
  return `${(safeFrames / safeFps).toFixed(1)}s`;
}

export function getActiveChapter(
  chapters: ChapterMarker[],
  frame: number
): ChapterMarker | null {
  if (chapters.length === 0) return null;
  const clamped = Math.max(0, Math.floor(frame));
  for (const chapter of chapters) {
    if (clamped >= chapter.from && clamped < chapter.from + chapter.duration) {
      return chapter;
    }
  }
  return chapters[chapters.length - 1];
}

export function getAdjacentChapterFrame(
  chapters: ChapterMarker[],
  currentFrame: number,
  direction: "prev" | "next",
  fps: number = 60
): number {
  if (chapters.length === 0) return 0;
  const active = getActiveChapter(chapters, currentFrame);
  if (!active) return chapters[0].from;
  const activeIndex = chapters.findIndex((c) => c.id === active.id);

  if (direction === "next") {
    const nextIdx = Math.min(chapters.length - 1, activeIndex + 1);
    return chapters[nextIdx].from;
  }

  // Standard transport behavior: if > 1s into current chapter, restart it; else go previous
  if (currentFrame - active.from > fps) {
    return active.from;
  }
  const prevIdx = Math.max(0, activeIndex - 1);
  return chapters[prevIdx].from;
}

export function resolveDesignSlotSrc(
  slotValue: string | null | undefined,
  staticFileResolver: (path: string) => string
): string | null {
  if (!slotValue) return null;
  if (/^(blob:|data:|https?:\/\/|\/)/.test(slotValue)) {
    return slotValue;
  }
  return staticFileResolver(`design/${slotValue}`);
}
