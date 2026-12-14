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
 * Scene 04 — Tactile Metrics & 4-Pillar Spine (8.0s - 10.5s | f480 - f630 local 0..150)
 * Glossy translucent-violet 3D glass orb slides along central spine.
 * Left: Odometer 00 -> 04 Disiplin Spesialis.
 * Right: 3 staggered KPI cards with progress bars (38 Prov, 60 FPS, 100% IP).
 * Exit: Orb expands into Obsidian portal engulfing screen into Scene 05.
 */
export const Scene04Metrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Odometer count 00 -> 04
  const countVal = Math.min(
    4,
    Math.floor(
      interpolate(frame, [4, 52], [0, 4.9], {
        easing: CINEMA_EASE,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );
  const formattedCount = `0${countVal}`;

  const leftEnter = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  // 3D glossy violet orb sliding down the vertical spine (top -> center)
  const orbY = interpolate(frame, [0, 75, 118], [160, 470, 470], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbBounce = Math.sin(frame * 0.14) * 5;

  const kpis = [
    {
      value: "38 Prov",
      label: "514 Kab/Kota Terpetakan 3D",
      color: COLORS.violet,
      delay: 18,
      fillPct: 92,
    },
    {
      value: "60 FPS",
      label: "Standar Motion & WebGL Produksi",
      color: COLORS.lime,
      delay: 38,
      fillPct: 100,
    },
    {
      value: "100% IP",
      label: "File Mentah Penuh & Mutual NDA",
      color: COLORS.ink,
      delay: 58,
      fillPct: 100,
    },
  ];

  // Portal expansion f122 - f150 (global f602 - f630)
  const portalExpand = interpolate(frame, [122, 150], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbScale = interpolate(portalExpand, [0, 1], [1, 36]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper, overflow: "hidden" }}>
      {/* Main Split Stage (Safe in Top 78%) */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "70px 110px 190px 110px",
          opacity: interpolate(portalExpand, [0, 0.4], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* LEFT: Massive 04 Discipline Odometer */}
        <div
          style={{
            flex: 1,
            paddingRight: 80,
            opacity: leftEnter,
            transform: `translateY(${interpolate(leftEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: COLORS.violet,
              textTransform: "uppercase",
            }}
          >
            BUKTI &amp; SKALA STUDIO
          </span>

          <div
            style={{
              marginTop: 14,
              display: "flex",
              alignItems: "baseline",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 210,
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: "-0.05em",
                color: COLORS.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formattedCount}
            </span>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                color: COLORS.violet,
              }}
            >
              ×
            </span>
          </div>

          <h3
            style={{
              margin: "12px 0 0 0",
              fontFamily: FONTS.display,
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              color: COLORS.ink,
            }}
          >
            Disiplin Spesialis dalam 1 Tim.
          </h3>

          <p
            style={{
              margin: "14px 0 0 0",
              fontFamily: FONTS.sans,
              fontSize: 21,
              color: COLORS.inkSecondary,
              lineHeight: 1.45,
            }}
          >
            Tanpa friksi vendor terpisah. Dari data mentah hingga master video 60fps.
          </p>
        </div>

        {/* CENTER VERTICAL SPINE + TACTILE ORB ANCHOR */}
        <div
          style={{
            width: 2,
            height: 520,
            backgroundColor: COLORS.lineStrong,
            position: "relative",
          }}
        />

        {/* RIGHT: 3 Staggered KPI Cards */}
        <div
          style={{
            flex: 1.1,
            paddingLeft: 80,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {kpis.map((kpi) => {
            const kEnter = spring({
              frame: Math.max(0, frame - kpi.delay),
              fps,
              config: SPRINGS.SNAPPY_UI,
            });
            const barWidth = interpolate(kEnter, [0, 1], [0, kpi.fillPct]);
            return (
              <div
                key={kpi.value}
                style={{
                  backgroundColor: COLORS.paperCard,
                  border: `1px solid ${COLORS.line}`,
                  borderRadius: 16,
                  padding: "24px 30px",
                  opacity: kEnter,
                  transform: `translateX(${interpolate(kEnter, [0, 1], [44, 0])}px)`,
                  boxShadow: "0 16px 34px -20px rgba(20, 20, 22, 0.16)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 44,
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                      color: kpi.color,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {kpi.value}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 20,
                      fontWeight: 500,
                      color: COLORS.inkSecondary,
                    }}
                  >
                    {kpi.label}
                  </span>
                </div>

                {/* Animated Metric Progress Track */}
                <div
                  style={{
                    marginTop: 14,
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: COLORS.paperElevated,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barWidth}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: kpi.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Tactile 3D Glossy Translucent-Violet Glass Orb (Exact X aligned with spine at 920px!) */}
      <div
        style={{
          position: "absolute",
          left: 920,
          top: orbY + orbBounce,
          width: 78,
          height: 78,
          borderRadius: "999px",
          transform: `translate(-50%, -50%) scale(${orbScale})`,
          background:
            portalExpand > 0.25
              ? COLORS.obsidian
              : "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(155,107,255,0.72) 34%, rgba(96,20,196,0.95) 78%, rgba(18,18,24,0.98) 100%)",
          boxShadow:
            portalExpand > 0.25
              ? `0 0 80px ${COLORS.violetDark}`
              : "0 20px 38px rgba(96, 20, 196, 0.35), inset 0 4px 12px rgba(255,255,255,0.7)",
          border: "1px solid rgba(255,255,255,0.55)",
          zIndex: 45,
        }}
      />
    </AbsoluteFill>
  );
};
