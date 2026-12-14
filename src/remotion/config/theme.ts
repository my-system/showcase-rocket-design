import { Easing } from "remotion";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadInstrumentSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadIBMPlexMono } from "@remotion/google-fonts/IBMPlexMono";

const bricolage = loadBricolage("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const instrumentSerif = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakarta("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const ibmMono = loadIBMPlexMono("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export const FONTS = {
  display: bricolage.fontFamily,
  serifItalic: instrumentSerif.fontFamily,
  sans: plusJakarta.fontFamily,
  mono: ibmMono.fontFamily,
} as const;

export const COLORS = {
  // Light Studio Paper
  paper: "#F4F3EF",
  paperCard: "#FFFFFF",
  paperElevated: "#ECEBE5",
  line: "#DEDCD4",
  lineStrong: "#B4B1A6",
  ink: "#141416",
  inkSecondary: "#484B54",
  inkMuted: "#666973",

  // Dark Carbon Obsidian Theater
  obsidian: "#121218",
  obsidianSurface: "#1A1A24",
  obsidianElevated: "#232330",
  obsidianLine: "#2E2E40",
  obsidianInk: "#F7F7FA",
  obsidianSecondary: "#B4B8C6",
  obsidianMuted: "#868B9E",

  // Brand & 4 Pillars
  violet: "#6014C4",
  violetHover: "#4C0FA0",
  violetDark: "#9B6BFF",
  violetSoft: "#F1E9FC",

  lime: "#88C818",
  limeDark: "#A6E634",

  teal: "#0F8B6D",
  tealDark: "#34D399",

  orchidDark: "#C084FC",
} as const;

export const SPRINGS = {
  SNAPPY_UI: { damping: 18, stiffness: 260, mass: 0.7 },
  EDITORIAL_HEAVY: { damping: 24, stiffness: 140, mass: 1.0 },
  IMPACT_POP: { damping: 12, stiffness: 320, mass: 0.6 },
} as const;

export const CINEMA_EASE = Easing.bezier(0.76, 0, 0.24, 1);
export const OUT_EXPO = Easing.bezier(0.22, 1, 0.36, 1);

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// 2520 frames = 42.0s @ 60fps (Beat-locked to FlowMusic 125.91 BPM)
export const TIMELINE = {
  totalFrames: 2520,
  scene01: { from: 0, duration: 150 },     // 0.00s - 2.50s
  scene02: { from: 150, duration: 162 },   // 2.50s - 5.20s (IntroSplash cutoff sync!)
  scene03: { from: 312, duration: 168 },   // 5.20s - 8.00s
  scene04: { from: 480, duration: 150 },   // 8.00s - 10.50s
  scene05: { from: 630, duration: 343 },   // 10.50s - 16.22s (Main Drop @ f630)
  scene06: { from: 973, duration: 286 },   // 16.22s - 20.98s
  scene07: { from: 1259, duration: 514 },  // 20.98s - 29.55s (Peak Drop 2 @ f1546)
  scene08: { from: 1773, duration: 541 },  // 29.55s - 38.57s (Chibi 2-beat kicks @ 57f)
  scene09: { from: 2314, duration: 206 },  // 38.57s - 42.00s (Drums out @ f2314)
} as const;

export const MOTION_REEL_TIMELINE = {
  totalFrames: 1080, // 18.0s @ 60fps (Beat-locked to 43.50s..61.50s)
  intro: { from: 0, duration: 114 },         // 0.00s - 1.90s (Hits Peak Drop 2 @ 1.90s!)
  eduReels: { from: 114, duration: 286 },    // 1.90s - 6.67s
  hostSpotlight: { from: 400, duration: 300 }, // 6.67s - 11.67s
  hypeCuts: { from: 700, duration: 182 },    // 11.67s - 14.70s
  outro: { from: 882, duration: 198 },       // 14.70s - 18.00s (Drums out @ 14.70s!)
} as const;
