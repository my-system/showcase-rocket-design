import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChapterHeader } from "../components/ChapterHeader";
import { CINEMA_EASE, COLORS, FONTS, SPRINGS } from "../config/theme";

/**
 * Scene 05 — 01 DECODE: Analisis Data & Geospasial 3D (10.5s - 16.5s | f630 - f990 local 0..360)
 * Obsidian theater, SVG Data Conduit particles -> 3D tilted Nusantara Pulse map video + 2 floating 3D BI HUD cards.
 */
export const Scene05Data3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stageEnter = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  // Gentle 3D camera sweep over video monitor + slow zoom
  const rotY = interpolate(frame, [0, 343], [-7, 4]);
  const videoScale = interpolate(frame, [0, 343], [1.0, 1.07]);

  // Two HUD cards staggered entry
  const hud1 = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });
  const hud2 = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  // Animated spline progress on HUD 2 (starts promptly so curve is rich by mid-scene)
  const splineDraw = interpolate(frame, [64, 142], [360, 0], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated donut ring on HUD 1
  const donutStroke = interpolate(frame, [60, 140], [220, 96], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Lateral whip-pan blur exit (f318 - f343 local)
  const exitWhip = interpolate(frame, [318, 343], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const whipX = interpolate(exitWhip, [0, 1], [0, -1920]);
  const paperInX = interpolate(exitWhip, [0, 1], [1920, 0]);

  const sources = ["SQL DB", "CSV / XLS", "REST API"];
  const barHeights = [42, 68, 94, 58, 86];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      {/* Ambient Violet Radial Theater Glow */}
      <div
        style={{
          position: "absolute",
          top: -120,
          left: "30%",
          width: 960,
          height: 620,
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(155,107,255,0.22) 0%, rgba(96,20,196,0.06) 55%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />

      {/* Chapter Header */}
      <ChapterHeader
        code="01 DECODE"
        title="Analisis Data &amp; Peta 3D"
        subtitle="SQL / PYTHON · GEOSPASIAL · EXECUTIVE BI"
        accentColor={COLORS.violetDark}
        dark={true}
      />

      {/* Main Content Container (Wrapped for Lateral Whip-Pan Exit) */}
      <AbsoluteFill
        style={{
          transform: `translateX(${whipX}px)`,
          filter: exitWhip > 0.05 ? `blur(${exitWhip * 8}px)` : undefined,
        }}
      >
        {/* Left Data Conduit Source Nodes -> Video Stage */}
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 260,
            width: 220,
            display: "flex",
            flexDirection: "column",
            gap: 54,
            zIndex: 15,
          }}
        >
          {sources.map((src, i) => {
            const sEnter = spring({
              frame: Math.max(0, frame - (6 + i * 7)),
              fps,
              config: SPRINGS.SNAPPY_UI,
            });
            return (
              <div
                key={src}
                style={{
                  backgroundColor: COLORS.obsidianSurface,
                  border: `1px solid ${COLORS.obsidianLine}`,
                  borderRadius: 10,
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: sEnter,
                  transform: `translateX(${interpolate(sEnter, [0, 1], [-30, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    color: COLORS.obsidianInk,
                  }}
                >
                  {src}
                </span>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: i === 2 ? COLORS.limeDark : COLORS.violetDark,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Animated SVG Data Conduit Beams */}
        <svg
          width="200"
          height="260"
          viewBox="0 0 200 260"
          style={{
            position: "absolute",
            left: 292,
            top: 266,
            overflow: "visible",
            zIndex: 12,
          }}
        >
          <defs>
            <linearGradient id="dataConduitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={COLORS.violetDark} stopOpacity="0.4" />
              <stop offset="100%" stopColor={COLORS.limeDark} stopOpacity="0.95" />
            </linearGradient>
          </defs>
          {[22, 118, 214].map((y, idx) => {
            const p = ((frame * 0.025 + idx * 0.33) % 1);
            const cx = interpolate(p, [0, 1], [0, 150]);
            const cy = interpolate(p, [0, 1], [y, 118]);
            return (
              <g key={y}>
                <path
                  d={`M 0 ${y} C 65 ${y}, 85 118, 150 118`}
                  fill="none"
                  stroke="url(#dataConduitGrad)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <circle cx={cx} cy={cy} r="5" fill={idx === 2 ? COLORS.limeDark : COLORS.violetDark} />
              </g>
            );
          })}
        </svg>

        {/* Center 3D Perspective Stage playing Real Nusantara Pulse 3D Map */}
        <div
          style={{
            position: "absolute",
            left: 430,
            top: 196,
            width: 1000,
            height: 600, // Ends at y=796 (above 22% bottom safe margin!)
            perspective: 1400,
            opacity: stageEnter,
            zIndex: 16,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 18,
              border: `1.5px solid rgba(155, 107, 255, 0.48)`,
              backgroundColor: COLORS.obsidianSurface,
              overflow: "hidden",
              transform: `rotateY(${rotY}deg) rotateX(2deg) scale(${interpolate(stageEnter, [0, 1], [0.92, 1])})`,
              boxShadow:
                "0 36px 80px -24px rgba(0,0,0,0.85), 0 0 60px -18px rgba(155,107,255,0.35)",
              position: "relative",
            }}
          >
            <OffthreadVideo
              src={staticFile("media/nusantara-pulse.mp4")}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${videoScale})`,
              }}
            />
            {/* Top window bar overlay */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 16,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "rgba(18, 18, 24, 0.85)",
                backdropFilter: "blur(8px)",
                border: `1px solid ${COLORS.obsidianLine}`,
                borderRadius: 8,
                padding: "6px 12px",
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
                  fontSize: 12,
                  fontWeight: 500,
                  color: COLORS.obsidianInk,
                  letterSpacing: "0.06em",
                }}
              >
                NUSANTARA PULSE 3D · LIVE SPATIAL ENGINE
              </span>
            </div>
          </div>
        </div>

        {/* Floating Glass HUD Card 1 (Top Right): Donut + Bars */}
        <div
          style={{
            position: "absolute",
            right: 72,
            top: 215,
            width: 380,
            backgroundColor: "rgba(26, 26, 36, 0.90)",
            backdropFilter: "blur(14px)",
            border: `1px solid rgba(155, 107, 255, 0.42)`,
            borderRadius: 16,
            padding: "20px 22px",
            opacity: hud1,
            transform: `translate3d(${interpolate(hud1, [0, 1], [60, 0])}px, ${Math.sin(frame * 0.05) * 6}px, 0)`,
            boxShadow: "0 24px 48px rgba(0,0,0,0.55)",
            zIndex: 24,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: COLORS.violetDark,
                letterSpacing: "0.08em",
              }}
            >
              CAKUPAN DATA NASIONAL
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: COLORS.limeDark,
              }}
            >
              LIVE 100%
            </span>
          </div>

          <div
            style={{
              marginTop: 14,
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            {/* Animated Donut SVG */}
            <svg width="86" height="86" viewBox="0 0 86 86">
              <circle
                cx="43"
                cy="43"
                r="34"
                fill="none"
                stroke={COLORS.obsidianElevated}
                strokeWidth="11"
              />
              <circle
                cx="43"
                cy="43"
                r="34"
                fill="none"
                stroke={COLORS.limeDark}
                strokeWidth="11"
                strokeDasharray="214"
                strokeDashoffset={45}
                transform="rotate(-90 43 43)"
              />
              <circle
                cx="43"
                cy="43"
                r="34"
                fill="none"
                stroke={COLORS.violetDark}
                strokeWidth="11"
                strokeDasharray="214"
                strokeDashoffset={donutStroke}
                transform="rotate(-90 43 43)"
              />
            </svg>

            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.obsidianInk,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                38 PROVINSI
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 16,
                  color: COLORS.obsidianSecondary,
                  marginTop: 2,
                }}
              >
                514 Kabupaten / Kota
              </div>
            </div>
          </div>

          {/* Mini Animated Bars */}
          <div
            style={{
              marginTop: 16,
              display: "flex",
              alignItems: "flex-end",
              gap: 10,
              height: 44,
            }}
          >
            {barHeights.map((h, idx) => {
              const barGrow = spring({
                frame: Math.max(0, frame - (70 + idx * 6)),
                fps,
                config: SPRINGS.SNAPPY_UI,
              });
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: `${h * barGrow}%`,
                    borderRadius: "4px 4px 2px 2px",
                    backgroundColor: idx % 2 === 0 ? COLORS.violetDark : COLORS.limeDark,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Floating Glass HUD Card 2 (Middle Right): Spline Telemetry */}
        <div
          style={{
            position: "absolute",
            right: 72,
            top: 492,
            width: 380,
            backgroundColor: "rgba(26, 26, 36, 0.90)",
            backdropFilter: "blur(14px)",
            border: `1px solid rgba(166, 230, 52, 0.35)`,
            borderRadius: 16,
            padding: "20px 22px",
            opacity: hud2,
            transform: `translate3d(${interpolate(hud2, [0, 1], [60, 0])}px, ${Math.cos(frame * 0.05) * 6}px, 0)`,
            boxShadow: "0 24px 48px rgba(0,0,0,0.55)",
            zIndex: 24,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: COLORS.obsidianSecondary,
                letterSpacing: "0.08em",
              }}
            >
              EXECUTIVE BI · TREN REAL-TIME
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                color: COLORS.limeDark,
              }}
            >
              ▲ +12.5%
            </span>
          </div>

          <svg width="336" height="96" viewBox="0 0 336 96" style={{ marginTop: 12 }}>
            <path
              d="M 8 78 Q 52 72, 92 48 T 178 44 T 264 24 T 328 14"
              fill="none"
              stroke={COLORS.violetDark}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="360"
              strokeDashoffset={splineDraw}
            />
            <path
              d="M 8 84 Q 70 80, 128 66 T 226 56 T 328 34"
              fill="none"
              stroke={COLORS.limeDark}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="360"
              strokeDashoffset={splineDraw * 1.05}
            />
          </svg>

          <div
            style={{
              marginTop: 8,
              fontFamily: FONTS.mono,
              fontSize: 12,
              color: COLORS.obsidianMuted,
            }}
          >
            COORD -1.40° / 116.20° · UU PDP 27/2022
          </div>
        </div>
      </AbsoluteFill>

      {/* Incoming Studio Paper Whip-Pan Curtain for Scene 06 */}
      {exitWhip > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.paper,
            transform: `translateX(${paperInX}px)`,
            zIndex: 45,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
