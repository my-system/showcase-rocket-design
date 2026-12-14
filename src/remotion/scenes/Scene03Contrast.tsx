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
 * Scene 03 — Contrast Punch: "SATU TIM. CUSTOM IMPACT." (5.2s - 8.0s | f312 - f480 local 0..168)
 * Obsidian Multi-Vendor Problem -> Lime Diagonal Katana Slash + 2f RGB Glitch -> Paper Split Wipe
 */
export const Scene03Contrast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Left Obsidian problem statement enter
  const badEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  // Diagonal Lime slash right before heavy bass hit
  const slashProgress = interpolate(frame, [62, 78], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2-frame RGB chromatic glitch + micro shake on slash impact
  const isGlitch = frame >= 66 && frame <= 69;
  const shakeX = isGlitch ? (frame % 2 === 0 ? 7 : -6) : 0;
  const shakeY = isGlitch ? (frame % 2 === 0 ? -4 : 5) : 0;

  // Split-screen Studio Paper wipe slamming SATU TIM. right on f412 (local f100) heavy bass hit
  const wipeProgress = interpolate(frame, [86, 112], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Paper takes 58% right side cleanly after wipe
  const paperWidthPct = interpolate(wipeProgress, [0, 1], [0, 58]);

  const goodEnter = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  const orbitDeg = frame * 1.4;

  // Smooth exit dissolve/slide out at end
  const exitShift = interpolate(frame, [152, 168], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leftPanelWidthPct = 100 - paperWidthPct;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidian,
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Left/Full Obsidian Layer: Multi-vendor friction */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: `${leftPanelWidthPct}%`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 120,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "0 48px",
            opacity: badEnter,
            transform: `scale(${interpolate(wipeProgress, [0, 1], [1, 0.86])})`,
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: FONTS.mono,
              fontSize: 15,
              letterSpacing: "0.14em",
              color: COLORS.obsidianMuted,
              textTransform: "uppercase",
            }}
          >
            MASALAH MULTI-VENDOR
          </p>

          <div style={{ position: "relative", marginTop: 18 }}>
            {/* Chromatic glitch ghost layers on slash impact */}
            {isGlitch && (
              <>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    fontFamily: FONTS.display,
                    fontSize: leftPanelWidthPct > 60 ? 78 : 54,
                    fontWeight: 800,
                    lineHeight: 1.04,
                    color: COLORS.violetDark,
                    transform: "translate(-6px, 2px)",
                    opacity: 0.75,
                  }}
                >
                  TEMPLATE KAKU &amp;
                  <br />
                  TIM TERPISAH
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    fontFamily: FONTS.display,
                    fontSize: leftPanelWidthPct > 60 ? 78 : 54,
                    fontWeight: 800,
                    lineHeight: 1.04,
                    color: COLORS.limeDark,
                    transform: "translate(6px, -2px)",
                    opacity: 0.75,
                  }}
                >
                  TEMPLATE KAKU &amp;
                  <br />
                  TIM TERPISAH
                </div>
              </>
            )}

            <h2
              style={{
                margin: 0,
                fontFamily: FONTS.display,
                fontSize: leftPanelWidthPct > 60 ? 78 : 54,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                color: slashProgress > 0.4 ? "rgba(180,184,198,0.42)" : COLORS.obsidianInk,
              }}
            >
              TEMPLATE KAKU &amp;
              <br />
              TIM TERPISAH
            </h2>

            {/* Razor-Sharp Diagonal Fresh Lime Slash */}
            {slashProgress > 0 && (
              <svg
                viewBox="0 0 800 180"
                style={{
                  position: "absolute",
                  inset: "-10% -8%",
                  width: "116%",
                  height: "120%",
                  overflow: "visible",
                }}
              >
                <line
                  x1="30"
                  y1="150"
                  x2={interpolate(slashProgress, [0, 1], [30, 770])}
                  y2={interpolate(slashProgress, [0, 1], [150, 26])}
                  stroke={COLORS.limeDark}
                  strokeWidth="12"
                  strokeLinecap="round"
                  style={{
                    filter: "drop-shadow(0 0 18px rgba(166, 230, 52, 0.85))",
                  }}
                />
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Right Split-Screen Studio Paper Panel: SATU TIM. Custom Impact. */}
      {paperWidthPct > 0.1 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            width: `${paperWidthPct}%`,
            backgroundColor: COLORS.paper,
            borderLeft: `3px solid ${COLORS.violet}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 120,
            overflow: "hidden",
            boxShadow: "-24px 0 60px rgba(0,0,0,0.45)",
          }}
        >
          {/* Orbiting 4-Pillar Discipline Dots */}
          <div
            style={{
              position: "absolute",
              width: 480,
              height: 480,
              transform: `rotate(${orbitDeg}deg)`,
              opacity: goodEnter * 0.85,
            }}
          >
            {[
              { color: COLORS.violet, deg: 0 },
              { color: COLORS.lime, deg: 90 },
              { color: COLORS.teal, deg: 180 },
              { color: COLORS.orchidDark, deg: 270 },
            ].map((dot) => {
              const rad = (dot.deg * Math.PI) / 180;
              return (
                <div
                  key={dot.deg}
                  style={{
                    position: "absolute",
                    left: 240 + Math.cos(rad) * 230 - 7,
                    top: 240 + Math.sin(rad) * 230 - 7,
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: dot.color,
                    boxShadow: `0 0 16px ${dot.color}`,
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              position: "relative",
              textAlign: "left",
              padding: "0 76px",
              opacity: goodEnter,
              transform: `translateX(${interpolate(goodEnter, [0, 1], [60, 0])}px)`,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: COLORS.violet,
                textTransform: "uppercase",
              }}
            >
              YANG ANDA DAPAT
            </p>

            <h2
              style={{
                margin: "16px 0 0 0",
                fontFamily: FONTS.display,
                fontSize: 92,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                color: COLORS.ink,
              }}
            >
              SATU TIM.
            </h2>

            <div
              style={{
                marginTop: 14,
                display: "inline-block",
                backgroundColor: COLORS.violet,
                color: "#FFFFFF",
                fontFamily: FONTS.serifItalic,
                fontStyle: "italic",
                fontSize: 78,
                lineHeight: 1.02,
                padding: "10px 36px 16px 32px",
                borderRadius: 999,
                boxShadow: "0 20px 44px -16px rgba(96, 20, 196, 0.5)",
              }}
            >
              Custom Impact.
            </div>

            <p
              style={{
                margin: "24px 0 0 0",
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 500,
                color: COLORS.inkSecondary,
                maxWidth: 640,
                lineHeight: 1.45,
              }}
            >
              Data, Brand, Web Interaktif &amp; Motion 60fps dalam satu alur
              kerja terpadu.
            </p>
          </div>
        </div>
      )}

      {/* Smooth Slide-Up Reveal into Scene 04 Studio Paper */}
      {exitShift > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.paper,
            transform: `translateX(${interpolate(exitShift, [0, 1], [1920, 0])}px)`,
            zIndex: 45,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
