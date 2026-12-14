import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SPRINGS } from "../config/theme";

type ChapterHeaderProps = {
  code: string;
  title: string;
  subtitle: string;
  accentColor: string;
  dark?: boolean;
  delayFrames?: number;
};

export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  code,
  title,
  subtitle,
  accentColor,
  dark = true,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  const translateY = interpolate(enter, [0, 1], [-16, 0]);
  const lineScale = spring({
    frame: Math.max(0, frame - delayFrames - 6),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 72,
        zIndex: 30,
        opacity: enter,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            backgroundColor: accentColor,
            color: dark ? "#0B0D11" : "#FFFFFF",
            fontFamily: FONTS.mono,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.09em",
            padding: "5px 12px",
            borderRadius: 5,
            textTransform: "uppercase",
          }}
        >
          {code}
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: dark ? COLORS.obsidianMuted : COLORS.inkMuted,
          }}
        >
          {subtitle}
        </span>
      </div>

      <h2
        style={{
          margin: "10px 0 0 0",
          fontFamily: FONTS.display,
          fontSize: 40,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
          color: dark ? COLORS.obsidianInk : COLORS.ink,
        }}
      >
        {title}
      </h2>

      <div
        style={{
          marginTop: 12,
          height: 2,
          width: 240,
          backgroundColor: dark
            ? "rgba(255,255,255,0.08)"
            : "rgba(20,20,22,0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${lineScale * 100}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>
    </div>
  );
};
