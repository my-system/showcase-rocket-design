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
 * Scene 09 — Launch Finale & Seamless Loop (37.5s - 42.0s | f2250 - f2520 local 0..270)
 * Clean Studio Paper reveal -> BANGUN KARYA YANG [Tak Terlupakan.] -> CTA & Logo -> Clean paper wipe
 * to #F4F3EF by f270 so Hero looping back to Scene 01 Frame 0 has zero visual pop.
 */
export const Scene09Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flash dissolve in at f0 - f16
  const flashOut = interpolate(frame, [0, 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  const pillPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: SPRINGS.IMPACT_POP,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  // Compass calibration ring
  const ringRotate = interpolate(frame, [0, 206], [0, 24]);

  // Seamless Studio Paper Loop Wipe at f176 - f204 (global f2490 - f2518)
  const loopOutOpacity = interpolate(frame, [176, 204], [1, 0], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 145, // Top 78% safe zone!
          opacity: loopOutOpacity,
        }}
      >
        {/* Subtle Compass Ring */}
        <svg
          width="860"
          height="860"
          viewBox="0 0 860 860"
          style={{
            position: "absolute",
            top: "44%",
            left: "50%",
            transform: `translate(-50%, -50%) rotate(${ringRotate}deg)`,
            opacity: 0.45 * heroEnter,
          }}
        >
          <circle
            cx="430"
            cy="430"
            r="360"
            fill="none"
            stroke={COLORS.lineStrong}
            strokeWidth="1.2"
          />
          <circle
            cx="430"
            cy="430"
            r="280"
            fill="none"
            stroke={COLORS.line}
            strokeWidth="1"
            strokeDasharray="6 8"
          />
        </svg>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            opacity: heroEnter,
            transform: `translateY(${interpolate(heroEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 500,
              letterSpacing: "0.14em",
              color: COLORS.inkMuted,
              textTransform: "uppercase",
            }}
          >
            TERBUKA UNTUK PROYEK · INDONESIA &amp; REMOTE-READY
          </span>

          <h2
            style={{
              margin: "20px 0 0 0",
              fontFamily: FONTS.display,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              color: COLORS.ink,
            }}
          >
            BANGUN KARYA
          </h2>

          <div
            style={{
              marginTop: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                color: COLORS.ink,
              }}
            >
              YANG
            </span>
            <span
              style={{
                backgroundColor: COLORS.violet,
                color: "#FFFFFF",
                fontFamily: FONTS.serifItalic,
                fontStyle: "italic",
                fontSize: 90,
                lineHeight: 1.0,
                padding: "10px 42px 18px 38px",
                borderRadius: 999,
                transform: `scale(${pillPop})`,
                boxShadow: "0 22px 52px -16px rgba(96, 20, 196, 0.45)",
              }}
            >
              Tak Terlupakan.
            </span>
          </div>

          {/* CTA Lockup: Mini Logo + Dark Pill + Email */}
          <div
            style={{
              marginTop: 40,
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: ctaEnter,
              transform: `translateY(${interpolate(ctaEnter, [0, 1], [16, 0])}px)`,
            }}
          >
            <Img
              src={staticFile("assets/logo.png")}
              style={{ height: 64, width: "auto", objectFit: "contain" }}
            />

            <div
              style={{
                backgroundColor: COLORS.obsidian,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "16px 32px",
                fontFamily: FONTS.sans,
                fontSize: 20,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 18px 36px -14px rgba(18, 18, 24, 0.4)",
              }}
            >
              <span>Konsultasi Proyek · 0822-5970-9316</span>
              <span style={{ color: COLORS.limeDark }}>→</span>
            </div>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: COLORS.inkSecondary,
              }}
            >
              hello@therocketdesign.com
            </span>
          </div>

          {/* Compact Trust Strip */}
          <div
            style={{
              marginTop: 28,
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.12em",
              color: COLORS.inkMuted,
              textTransform: "uppercase",
              opacity: ctaEnter,
            }}
          >
            01 DATA · 02 DESAIN · 03 WEB · 04 MOTION · 100% HAK EKONOMI PENUH
          </div>
        </div>
      </AbsoluteFill>

      {/* Initial Entry Flash Dissolve */}
      {flashOut > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#FFFFFF",
            opacity: flashOut,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
