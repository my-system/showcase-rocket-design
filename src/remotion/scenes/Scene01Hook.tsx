import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CINEMA_EASE, COLORS, FONTS, SPRINGS } from "../config/theme";

/**
 * Scene 01 — Kinetic Hook: "DATA. STORY. IMPACT." (0.0s - 2.6s | f0 - f156)
 * Studio Paper #F4F3EF, typewriter burst -> pull-back hero -> optical zoom into violet dot.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (f0 - f54): Rapid mechanical typing "DATA." + "STORY."
  const dataFull = "DATA";
  const dataChars = Math.min(
    dataFull.length,
    Math.floor(interpolate(frame, [4, 24], [0, 4.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );
  const dataDotScale = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SPRINGS.IMPACT_POP,
  });

  // Shift out DATA/STORY upward-left smoothly to reveal full hero lockup at f54
  const storyEnter = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });
  const storyChars = Math.min(
    5,
    Math.floor(interpolate(frame, [32, 50], [0, 5.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );
  const storyDotScale = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: SPRINGS.IMPACT_POP,
  });

  // Phase B (f56 - f114): Camera pull-back opening ONE STUDIO THAT [Launches] IMPACT.
  const heroProgress = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  const pillPop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: SPRINGS.IMPACT_POP,
  });

  // Optical zoom-in through violet dot at f110 - f150
  const exitZoom = interpolate(frame, [110, 150], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneScale =
    interpolate(heroProgress, [0, 1], [1.14, 1.0]) *
    interpolate(exitZoom, [0, 1], [1.0, 2.35]);
  const exitBlur = interpolate(exitZoom, [0.1, 0.9], [0, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(exitZoom, [0.65, 1.0], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase A -> Phase B crossfade
  const phaseAOpacity = interpolate(frame, [52, 62], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phaseATranslateX = interpolate(frame, [52, 64], [0, -80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorBlink = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.15;

  // Radial calibration rings in background
  const ringDraw = interpolate(frame, [10, 90], [1200, 0], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        opacity: exitOpacity,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 140, // Strict top 78% safe zone!
          transform: `scale(${sceneScale})`,
          filter: exitBlur > 0.2 ? `blur(${exitBlur}px)` : undefined,
          transformOrigin: "62% 54%",
        }}
      >
        {/* Subtle Editorial Compass Rings */}
        <svg
          width="920"
          height="920"
          viewBox="0 0 920 920"
          style={{
            position: "absolute",
            top: "44%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.45,
          }}
        >
          <circle
            cx="460"
            cy="460"
            r="380"
            fill="none"
            stroke={COLORS.lineStrong}
            strokeWidth="1"
            strokeDasharray="1200"
            strokeDashoffset={ringDraw}
          />
          <circle
            cx="460"
            cy="460"
            r="275"
            fill="none"
            stroke={COLORS.line}
            strokeWidth="1"
            strokeDasharray="6 6"
          />
        </svg>

        {/* PHASE A: Rapid Typewriter "DATA. STORY." */}
        {frame < 66 && (
          <div
            style={{
              position: "absolute",
              display: "flex",
              alignItems: "center",
              gap: 34,
              opacity: phaseAOpacity,
              transform: `translateX(${phaseATranslateX}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 138,
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: COLORS.ink,
                }}
              >
                {dataFull.slice(0, dataChars)}
              </span>
              <span
                style={{
                  display: "inline-block",
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: COLORS.violet,
                  marginLeft: 6,
                  transform: `scale(${dataDotScale})`,
                }}
              />
              {frame < 32 && (
                <span
                  style={{
                    display: "inline-block",
                    width: 8,
                    height: 110,
                    backgroundColor: COLORS.violet,
                    marginLeft: 10,
                    opacity: cursorBlink,
                  }}
                />
              )}
            </div>

            {frame >= 31 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  opacity: storyEnter,
                  transform: `translateX(${interpolate(storyEnter, [0, 1], [36, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 138,
                    fontWeight: 800,
                    letterSpacing: "-0.04em",
                    color: COLORS.ink,
                  }}
                >
                  {"STORY".slice(0, storyChars)}
                </span>
                <span
                  style={{
                    display: "inline-block",
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    backgroundColor: COLORS.lime,
                    marginLeft: 6,
                    transform: `scale(${storyDotScale})`,
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* PHASE B: Full Editorial Hero Hook */}
        {frame >= 54 && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              opacity: heroProgress,
              transform: `translateY(${interpolate(heroProgress, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 18px",
                borderRadius: 999,
                border: `1px solid ${COLORS.line}`,
                backgroundColor: "rgba(255,255,255,0.92)",
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: COLORS.lime,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  color: COLORS.ink,
                  textTransform: "uppercase",
                }}
              >
                THE ROCKET DESIGN · STUDIO MULTIDISIPLIN
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 112,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                color: COLORS.ink,
              }}
            >
              ONE STUDIO THAT
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
                marginTop: 14,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: COLORS.violet,
                  color: "#FFFFFF",
                  fontFamily: FONTS.serifItalic,
                  fontStyle: "italic",
                  fontSize: 106,
                  lineHeight: 1,
                  padding: "10px 44px 18px 40px",
                  borderRadius: 999,
                  transform: `scale(${pillPop})`,
                  boxShadow: "0 20px 50px -15px rgba(96, 20, 196, 0.45)",
                }}
              >
                Launches
              </span>

              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 112,
                  fontWeight: 800,
                  lineHeight: 0.98,
                  letterSpacing: "-0.035em",
                  color: COLORS.ink,
                }}
              >
                IMPACT
                <span style={{ color: COLORS.violet }}>.</span>
              </span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
