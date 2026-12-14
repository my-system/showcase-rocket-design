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
import { ChapterHeader } from "../components/ChapterHeader";
import { DESIGN_SLOTS } from "../config/designSlots";
import { CINEMA_EASE, COLORS, FONTS, SPRINGS } from "../config/theme";

type ArtboardSpec = {
  slotValue: string | null;
  index: string;
  title: string;
  spec: string;
  width: number;
  height: number;
  baseX: number;
  baseY: number;
  rotZ: number;
  rotY: number;
  delay: number;
  zIndex: number;
};

const ArtboardCard: React.FC<{ board: ArtboardSpec; frame: number; fps: number }> = ({
  board,
  frame,
  fps,
}) => {
  const enter = spring({
    frame: Math.max(0, frame - board.delay),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  const floatY = Math.sin(frame * 0.04 + board.delay) * 7;
  const fanX = interpolate(enter, [0, 1], [0, board.baseX]);
  const fanY = interpolate(enter, [0, 1], [120, board.baseY]) + floatY;
  const rotZ = interpolate(enter, [0, 1], [0, board.rotZ]);
  const sheenPos = interpolate((frame - board.delay) % 160, [0, 110], [-140, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: board.width,
        height: board.height,
        zIndex: board.zIndex,
        opacity: enter,
        transform: `translate(-50%, -50%) translate3d(${fanX}px, ${fanY}px, 0) rotateY(${board.rotY}deg) rotateZ(${rotZ}deg) scale(${interpolate(enter, [0, 1], [0.85, 1])})`,
        backgroundColor: COLORS.paperCard,
        borderRadius: 16,
        border: `1.5px solid ${COLORS.lineStrong}`,
        boxShadow:
          board.zIndex >= 20
            ? "0 36px 76px -24px rgba(20,20,22,0.22), 0 0 0 1px rgba(255,255,255,0.8) inset"
            : "0 24px 48px -20px rgba(20,20,22,0.14)",
        overflow: "hidden",
      }}
    >
      {board.slotValue ? (
        <Img
          src={
            /^(blob:|data:|https?:\/\/|\/)/.test(board.slotValue)
              ? board.slotValue
              : staticFile(`design/${board.slotValue}`)
          }
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${interpolate(frame, [0, 300], [1.0, 1.06])})`,
          }}
        />
      ) : (
        /* Swiss Architectural Blueprint Empty Canvas (Ready for Friend's Design Files!) */
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            padding: 26,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundImage: `
              linear-gradient(to right, rgba(20,20,22,0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(20,20,22,0.035) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
          }}
        >
          {/* Crop Marks at 4 Corners */}
          {[
            { top: 12, left: 12 },
            { top: 12, right: 12 },
            { bottom: 12, left: 12 },
            { bottom: 12, right: 12 },
          ].map((pos, idx) => (
            <span
              key={idx}
              style={{
                position: "absolute",
                ...pos,
                fontFamily: FONTS.mono,
                fontSize: 13,
                color: COLORS.inkMuted,
              }}
            >
              +
            </span>
          ))}

          {/* Top Artboard Label */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: COLORS.violet,
              }}
            >
              {board.index} / {board.title}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 500,
                padding: "4px 10px",
                borderRadius: 999,
                backgroundColor: COLORS.paper,
                border: `1px solid ${COLORS.line}`,
                color: COLORS.inkSecondary,
              }}
            >
              SLOT SIAP ISI
            </span>
          </div>

          {/* Center Geometric Swiss Construction Wireframe */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
            }}
          >
            <svg width="210" height="150" viewBox="0 0 210 150" style={{ opacity: 0.72 }}>
              <rect
                x="15"
                y="15"
                width="180"
                height="120"
                rx="8"
                fill="none"
                stroke={COLORS.lineStrong}
                strokeWidth="1.2"
                strokeDasharray="5 5"
              />
              <circle
                cx="105"
                cy="75"
                r="42"
                fill="none"
                stroke={board.zIndex >= 20 ? COLORS.violet : COLORS.lime}
                strokeWidth="1.5"
              />
              <line x1="15" y1="15" x2="195" y2="135" stroke={COLORS.line} strokeWidth="1" />
              <line x1="195" y1="15" x2="15" y2="135" stroke={COLORS.line} strokeWidth="1" />
              <circle cx="105" cy="75" r="5" fill={COLORS.ink} />
            </svg>
          </div>

          {/* Bottom Artboard Spec */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `1px solid ${COLORS.line}`,
              paddingTop: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 15,
                fontWeight: 600,
                color: COLORS.ink,
              }}
            >
              {board.spec}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: COLORS.inkMuted,
              }}
            >
              ARTBOARD READY
            </span>
          </div>
        </div>
      )}

      {/* Moving Diagonal Glass Sheen Sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.55) 50%, transparent 65%)",
          transform: `translateX(${sheenPos}%)`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Scene 06 — 02 SHAPE: Desain & Brand Identity [MODULAR EMPTY SLOTS] (16.5s - 21.5s | f990 - f1290 local 0..300)
 * Full Studio Paper animation with 3 fanned 3D artboards + Pantone swatch fan + typography specimen + Bezier curve.
 */
export type Scene06DesignSlotsProps = {
  designSlots?: {
    brandIdentity?: string | null;
    pitchDeck?: string | null;
    companyProfile?: string | null;
  };
};

export const Scene06DesignSlots: React.FC<Scene06DesignSlotsProps> = ({
  designSlots,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slots = {
    brandIdentity: designSlots?.brandIdentity ?? DESIGN_SLOTS.brandIdentity,
    pitchDeck: designSlots?.pitchDeck ?? DESIGN_SLOTS.pitchDeck,
    companyProfile: designSlots?.companyProfile ?? DESIGN_SLOTS.companyProfile,
  };

  const boards: ArtboardSpec[] = [
    {
      slotValue: slots.brandIdentity,
      index: "01",
      title: "BRAND IDENTITY",
      spec: "Logo System & Guidelines",
      width: 360,
      height: 440,
      baseX: -520,
      baseY: -42,
      rotZ: -4.5,
      rotY: 12,
      delay: 14,
      zIndex: 14,
    },
    {
      slotValue: slots.companyProfile,
      index: "03",
      title: "COMPANY PROFILE",
      spec: "Editorial Print & PDF Interaktif",
      width: 400,
      height: 360,
      baseX: 525,
      baseY: -28,
      rotZ: 4.5,
      rotY: -12,
      delay: 32,
      zIndex: 15,
    },
    {
      slotValue: slots.pitchDeck,
      index: "02",
      title: "INVESTOR PITCH DECK",
      spec: "Master Slide System & Visual Story",
      width: 640,
      height: 410,
      baseX: 0,
      baseY: -48,
      rotZ: 0,
      rotY: 0,
      delay: 22,
      zIndex: 22,
    },
  ];

  // Pantone Swatch Fan (bottom-left, safely above 22% bottom margin!)
  const swatchEnter = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });
  const swatches = [
    { hex: "#6014C4", name: "Studio Violet", angle: -18 },
    { hex: "#88C818", name: "Fresh Lime", angle: -6 },
    { hex: "#141416", name: "Editorial Ink", angle: 6 },
    { hex: "#F4F3EF", name: "Studio Paper", angle: 18 },
  ];

  // Typography Specimen Card (top-right)
  const typoEnter = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  // Bezier Pen Curve draw
  const bezierDraw = interpolate(frame, [60, 160], [320, 0], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exit Zoom through center artboard -> Scene 07 (f258 - f286 local)
  const exitZoom = interpolate(frame, [258, 286], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper, overflow: "hidden" }}>
      <ChapterHeader
        code="02 SHAPE"
        title="Desain &amp; Brand Identity"
        subtitle="BRAND KIT · PITCH DECK · COMPANY PROFILE"
        accentColor={COLORS.lime}
        dark={false}
      />

      {/* Top-Right Typography & Spacing Specimen Card */}
      <div
        style={{
          position: "absolute",
          top: 96,
          right: 72,
          backgroundColor: COLORS.paperCard,
          border: `1px solid ${COLORS.line}`,
          borderRadius: 14,
          padding: "16px 22px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: typoEnter,
          transform: `translateY(${interpolate(typoEnter, [0, 1], [-20, 0])}px)`,
          boxShadow: "0 14px 32px -16px rgba(20,20,22,0.12)",
          zIndex: 25,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 38,
              fontWeight: 800,
              color: COLORS.ink,
            }}
          >
            Aa
          </span>
          <span
            style={{
              fontFamily: FONTS.serifItalic,
              fontStyle: "italic",
              fontSize: 36,
              color: COLORS.violet,
            }}
          >
            Bb
          </span>
        </div>
        <div style={{ borderLeft: `1px solid ${COLORS.line}`, paddingLeft: 16 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 600, color: COLORS.ink }}>
            DESIGN SYSTEM
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.inkMuted, marginTop: 4 }}>
            GRID 8PX · WCAG AA
          </div>
        </div>
      </div>

      {/* Main 3D Fanned Artboard Stage */}
      <AbsoluteFill
        style={{
          perspective: 1400,
          transform: `scale(${interpolate(exitZoom, [0, 1], [1, 1.85])})`,
          opacity: interpolate(exitZoom, [0.7, 1], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {boards.map((board) => (
          <ArtboardCard key={board.index} board={board} frame={frame} fps={fps} />
        ))}

        {/* Live Vector Bezier Curve Drawing Near Center Artboard */}
        <svg
          width="320"
          height="140"
          viewBox="0 0 320 140"
          style={{
            position: "absolute",
            right: 260,
            bottom: 260,
            zIndex: 28,
            overflow: "visible",
          }}
        >
          <path
            d="M 10 110 C 80 15, 210 125, 300 28"
            fill="none"
            stroke={COLORS.violet}
            strokeWidth="3"
            strokeDasharray="340"
            strokeDashoffset={bezierDraw}
          />
          {bezierDraw < 280 && (
            <>
              <line x1="10" y1="110" x2="80" y2="15" stroke={COLORS.lime} strokeWidth="1.5" />
              <circle cx="80" cy="15" r="5" fill={COLORS.lime} stroke={COLORS.ink} strokeWidth="1.5" />
              <circle cx="10" cy="110" r="6" fill={COLORS.paperCard} stroke={COLORS.violet} strokeWidth="2.5" />
              <circle cx="300" cy="28" r="6" fill={COLORS.violet} />
            </>
          )}
        </svg>
      </AbsoluteFill>

      {/* Bottom-Left Pantone Swatch Fan (y=680, safely above 22% bottom!) */}
      <div
        style={{
          position: "absolute",
          left: 88,
          bottom: 265,
          height: 110,
          opacity: swatchEnter,
          zIndex: 26,
        }}
      >
        {swatches.map((sw, idx) => {
          const rot = interpolate(swatchEnter, [0, 1], [0, sw.angle * 0.65]);
          return (
            <div
              key={sw.hex}
              style={{
                position: "absolute",
                left: idx * 54,
                top: 0,
                width: 86,
                height: 110,
                borderRadius: 10,
                backgroundColor: COLORS.paperCard,
                border: `1px solid ${COLORS.lineStrong}`,
                padding: 6,
                transformOrigin: "bottom left",
                transform: `rotate(${rot}deg)`,
                boxShadow: "0 10px 24px -10px rgba(20,20,22,0.22)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 66,
                  borderRadius: 6,
                  backgroundColor: sw.hex,
                  border: sw.hex === COLORS.paper ? `1px solid ${COLORS.line}` : undefined,
                }}
              />
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONTS.mono,
                  fontSize: 10,
                  fontWeight: 600,
                  color: COLORS.ink,
                }}
              >
                {sw.hex}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
