import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, FONTS, TIMELINE } from "../config/theme";

type GlobalChromeProps = {
  darkMode: boolean;
  chapterCode: string;
};

export const GlobalChrome: React.FC<GlobalChromeProps> = ({
  darkMode,
  chapterCode,
}) => {
  const frame = useCurrentFrame();
  const progressPct = Math.min(100, (frame / TIMELINE.totalFrames) * 100);

  const lineColor = darkMode
    ? "rgba(247, 247, 250, 0.045)"
    : "rgba(20, 20, 22, 0.05)";
  const crossColor = darkMode
    ? "rgba(180, 184, 198, 0.42)"
    : "rgba(102, 105, 115, 0.55)";
  const monoText = darkMode ? COLORS.obsidianMuted : COLORS.inkMuted;

  // Slow organic drift for diagonal studio window light on paper
  const beamShift = Math.sin(frame * 0.015) * 32;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 50 }}>
      {/* 12-Column Architectural Hairline Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(
            to right,
            transparent 0,
            transparent calc(100% / 12 - 1px),
            ${lineColor} calc(100% / 12 - 1px),
            ${lineColor} calc(100% / 12)
          )`,
        }}
      />

      {/* Diagonal Sunlit Studio Shadow (Light scenes only) */}
      {!darkMode && (
        <div
          style={{
            position: "absolute",
            inset: "-20%",
            background: `linear-gradient(
              118deg,
              rgba(20,20,22,0.035) 0%,
              rgba(20,20,22,0.035) 28%,
              rgba(255,255,255,0.22) 28.5%,
              rgba(255,255,255,0.22) 52%,
              rgba(20,20,22,0.04) 52.5%,
              rgba(20,20,22,0.015) 100%
            )`,
            transform: `translate3d(${beamShift}px, ${beamShift * 0.3}px, 0)`,
          }}
        />
      )}

      {/* Subtle Ambient Vignette for Depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: darkMode
            ? "radial-gradient(circle at 50% 42%, transparent 45%, rgba(8,8,12,0.52) 100%)"
            : "radial-gradient(circle at 50% 45%, transparent 58%, rgba(20,20,22,0.06) 100%)",
        }}
      />

      {/* Fine Animated Paper / Film Grain Overlay (lightweight tiled pattern for real-time 60fps) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: darkMode ? 0.045 : 0.035,
          backgroundImage:
            "radial-gradient(rgba(20,20,22,0.75) 0.65px, transparent 0.65px), radial-gradient(rgba(255,255,255,0.55) 0.5px, transparent 0.5px)",
          backgroundSize: "6px 6px, 9px 9px",
          backgroundPosition: `${(Math.floor(frame / 3) * 3) % 9}px ${(Math.floor(frame / 3) * 5) % 9}px, 0 0`,
          mixBlendMode: darkMode ? "screen" : "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Four Architectural Corner Crosshairs */}
      {[
        { top: 28, left: 36 },
        { top: 28, right: 36 },
        { bottom: 28, left: 36 },
        { bottom: 28, right: 36 },
      ].map((pos, idx) => (
        <span
          key={idx}
          style={{
            position: "absolute",
            ...pos,
            fontFamily: FONTS.mono,
            fontSize: 16,
            lineHeight: 1,
            color: crossColor,
            userSelect: "none",
          }}
        >
          +
        </span>
      ))}

      {/* Minimal Top-Right Brand Telemetry (Zero duplicate chapter titles or noisy stopwatch) */}
      <div
        style={{
          position: "absolute",
          top: 30,
          right: 72,
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontFamily: FONTS.mono,
          fontSize: 12,
          letterSpacing: "0.09em",
          color: monoText,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <span style={{ opacity: 0.85 }}>{chapterCode}</span>
        <span style={{ opacity: 0.32 }}>·</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "999px",
              backgroundColor: darkMode ? COLORS.limeDark : COLORS.violet,
              opacity: 0.65 + 0.35 * Math.sin(frame * 0.2),
            }}
          />
          60FPS
        </span>
        <div
          style={{
            width: 54,
            height: 3,
            borderRadius: 99,
            backgroundColor: darkMode
              ? "rgba(255,255,255,0.12)"
              : "rgba(20,20,22,0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: darkMode ? COLORS.limeDark : COLORS.violet,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
