import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CINEMA_EASE, COLORS, FONTS, SPRINGS } from "../config/theme";

/**
 * Scene 02 — Brand Ignition: "THE ROCKET DESIGN" (2.6s - 5.2s | f156 - f312 local 0..156)
 * IMPORTANT: Syncs cleanly to website IntroSplash cutoff at 5.2s (local frame 156)!
 * Holds logo centered and calm from local f109-f142 (global f265-f298), then iris-zooms
 * into Obsidian for full 42s continuous playback.
 */
export const Scene02Ignition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Circle calibration stroke drawing 360 deg
  const circleCircumference = 2 * Math.PI * 265;
  const circleDraw = interpolate(frame, [0, 48], [circleCircumference, 0], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dialRotate = interpolate(frame, [0, 162], [-45, 25]);

  // Diagonal rocket brand entrance
  const logoSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRINGS.IMPACT_POP,
  });
  const logoX = interpolate(logoSpring, [0, 1], [-46, 0]);
  const logoY = interpolate(logoSpring, [0, 1], [46, 0]);
  const logoScale = interpolate(logoSpring, [0, 1], [0.78, 1.0]);

  // Shockwave pulse ring right after logo lands
  const shockProgress = interpolate(frame, [16, 56], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Obsidian discipline pill under logo
  const pillSpring = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  // Subtle organic micro-breathing during the IntroSplash hold beat (f100-f142)
  const breathe = 1 + Math.sin(frame * 0.08) * 0.008;

  // Marquee ticker near upper-bottom safe boundary (above 22% bottom overlay!)
  const marqueeX = interpolate(frame, [10, 162], [0, -780]);
  const marqueeOpacity = interpolate(frame, [20, 40, 140, 156], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exit iris zoom into Obsidian (local f146 - f162 = global f296 - f312)
  const portalProgress = interpolate(frame, [146, 162], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const portalRadius = interpolate(portalProgress, [0, 1], [0, 1400]);

  const tickerText =
    "01 DECODE DATA  ·  02 SHAPE BRAND  ·  03 BUILD WEB  ·  04 AMPLIFY MOTION  ·  60 FPS STUDIO  ·  ";

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper, overflow: "hidden" }}>
      {/* Main Brand Lockup Stage (Safe in Top 78%) */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 150,
          transform: `scale(${breathe * interpolate(portalProgress, [0, 1], [1, 1.18])})`,
        }}
      >
        {/* Rotating Radar / Compass SVG Calibration Ring */}
        <svg
          width="660"
          height="660"
          viewBox="0 0 660 660"
          style={{
            position: "absolute",
            transform: `rotate(${dialRotate}deg)`,
          }}
        >
          <circle
            cx="330"
            cy="330"
            r="265"
            fill="none"
            stroke={COLORS.lineStrong}
            strokeWidth="1.5"
            strokeDasharray={circleCircumference}
            strokeDashoffset={circleDraw}
          />
          <circle
            cx="330"
            cy="330"
            r="298"
            fill="none"
            stroke={COLORS.line}
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          {/* Compass Cardinal Ticks */}
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 330 330)`}>
              <line
                x1="330"
                y1="44"
                x2="330"
                y2="62"
                stroke={deg === 0 ? COLORS.violet : COLORS.inkMuted}
                strokeWidth={deg === 0 ? "3" : "1.5"}
              />
            </g>
          ))}
        </svg>

        {/* Lime Shockwave Ring */}
        <div
          style={{
            position: "absolute",
            width: 320,
            height: 320,
            borderRadius: "999px",
            border: `3px solid ${COLORS.limeDark}`,
            opacity: interpolate(shockProgress, [0, 0.25, 1], [0, 0.85, 0]),
            transform: `scale(${interpolate(shockProgress, [0, 1], [0.5, 2.0])})`,
          }}
        />

        {/* Diagonal Fresh Lime Thrust Glow */}
        <div
          style={{
            position: "absolute",
            width: 240,
            height: 240,
            borderRadius: "999px",
            background: `radial-gradient(circle, rgba(166,230,52,0.28) 0%, rgba(96,20,196,0.12) 48%, transparent 72%)`,
            opacity: logoSpring,
            transform: `translate(${logoX - 30}px, ${logoY + 30}px)`,
          }}
        />

        {/* Brand Logo Lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: logoSpring,
            transform: `translate(${logoX}px, ${logoY}px) scale(${logoScale})`,
          }}
        >
          <Img
            src={staticFile("assets/logo.png")}
            style={{
              width: 320,
              height: "auto",
              objectFit: "contain",
              filter: "drop-shadow(0 18px 34px rgba(96, 20, 196, 0.16))",
            }}
          />

          {/* Obsidian 4-Discipline Pill */}
          <div
            style={{
              marginTop: 28,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: COLORS.obsidian,
              color: COLORS.obsidianInk,
              padding: "11px 28px",
              borderRadius: 999,
              border: `1px solid ${COLORS.obsidianLine}`,
              opacity: pillSpring,
              transform: `translateY(${interpolate(pillSpring, [0, 1], [16, 0])}px)`,
              boxShadow: "0 16px 36px -12px rgba(18, 18, 24, 0.35)",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: COLORS.limeDark,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              DATA · DESAIN · WEB · MOTION
            </span>
          </div>
        </div>
      </AbsoluteFill>

      {/* Architectural Ticker Band (Positioned cleanly at bottom 25% boundary so Hero overlay never hides it) */}
      <div
        style={{
          position: "absolute",
          bottom: 244,
          left: 0,
          right: 0,
          borderTop: `1px solid ${COLORS.line}`,
          borderBottom: `1px solid ${COLORS.line}`,
          backgroundColor: "rgba(255,255,255,0.65)",
          padding: "10px 0",
          overflow: "hidden",
          opacity: marqueeOpacity,
        }}
      >
        <div
          style={{
            display: "flex",
            whiteSpace: "nowrap",
            fontFamily: FONTS.mono,
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "0.12em",
            color: COLORS.inkSecondary,
            transform: `translateX(${marqueeX}px)`,
          }}
        >
          <span>{tickerText.repeat(4)}</span>
        </div>
      </div>

      {/* Iris Porthole Transition to Carbon Obsidian (#121218) at end of Scene 02 */}
      {portalProgress > 0 && (
        <div
          style={{
            position: "absolute",
            top: "42%",
            left: "50%",
            width: portalRadius * 2,
            height: portalRadius * 2,
            borderRadius: "999px",
            backgroundColor: COLORS.obsidian,
            border: `4px solid ${COLORS.limeDark}`,
            transform: "translate(-50%, -50%)",
            zIndex: 40,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
