import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChapterHeader } from "../components/ChapterHeader";
import { CINEMA_EASE, COLORS, FONTS, SPRINGS } from "../config/theme";

/**
 * Scene 07 — 03 BUILD: Website Interaktif, WebGL & Trilogi Portfolio Custom (21.5s - 29.5s | f1290 - f1770 local 0..480)
 * Part A (0..300f): Studio Paper 3D Perspective Carousel (Waroeng Kopi Sedap -> KalaNikah)
 * Part B (300..480f): Carbon Obsidian Triptych Accordion (Kamera 35mm -> Buku Monograf -> Gerbang Pintu VN + Light Flash Out)
 */
export const Scene07WebShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPartB = frame >= 287;

  // =========================================================================
  // PART A: 3D Coverflow Carousel (f0 - f287, swaps at 23.87s breakdown!)
  // =========================================================================
  const carouselShift = interpolate(frame, [156, 186], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const partAEnter = spring({
    frame,
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  const activeWorkNum = carouselShift < 0.5 ? "01 / 05" : "02 / 05";
  const activeBadge =
    carouselShift < 0.5
      ? { title: "Waroeng Kopi Sedap", tag: "WEBGL 60FPS · GSAP SCROLL" }
      : { title: "KalaNikah Studio", tag: "4 TEMA BUDAYA · MOBILE-FIRST" };

  // =========================================================================
  // PART B: Triptych Accordion Beat-Cut (f287 - f514, hits Peak Drop 2 @ f1546!)
  // =========================================================================
  const localB = Math.max(0, frame - 287);
  const activeIdx = localB < 76 ? 0 : localB < 152 ? 1 : 2;

  const panels = [
    {
      idx: "01",
      title: "KAMERA 35MM",
      sub: "Director's Lens & Filmstrip UI",
      video: "media/port-35mm.mp4",
      accent: COLORS.violetDark,
    },
    {
      idx: "02",
      title: "BUKU MONOGRAF 3D",
      sub: "Travertine & Editorial Katalog",
      video: "media/port-monograph.mp4",
      accent: COLORS.limeDark,
    },
    {
      idx: "03",
      title: "GERBANG PINTU & VN",
      sub: "Eye-Tracking & Portal Galaksi",
      video: "media/port-door-vn.mp4",
      accent: COLORS.tealDark,
    },
  ];

  // Smooth spring-smoothed widths for accordion panels (76f per beat)
  const w1 = spring({
    frame: Math.max(0, localB - 76),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });
  const w2 = spring({
    frame: Math.max(0, localB - 152),
    fps,
    config: SPRINGS.SNAPPY_UI,
  });

  let widthPcts = [64, 18, 18];
  if (activeIdx === 0) {
    widthPcts = [64, 18, 18];
  } else if (activeIdx === 1) {
    widthPcts = [
      interpolate(w1, [0, 1], [64, 18]),
      interpolate(w1, [0, 1], [18, 64]),
      18,
    ];
  } else {
    widthPcts = [
      18,
      interpolate(w2, [0, 1], [64, 18]),
      interpolate(w2, [0, 1], [18, 64]),
    ];
  }

  // Light Flash Bloom from Port Door galaxy portal at f496 - f514 -> Scene 08
  const flashBloom = interpolate(frame, [496, 514], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isPartB ? COLORS.obsidian : COLORS.paper,
        overflow: "hidden",
      }}
    >
      <ChapterHeader
        code="03 BUILD"
        title={isPartB ? "Trilogi Portfolio Custom" : "Website Interaktif & WebGL"}
        subtitle={
          isPartB
            ? "KAMERA 35MM · BUKU MONOGRAF · GERBANG PINTU"
            : "NEXT.JS · THREE.JS · GSAP · LENIS"
        }
        accentColor={isPartB ? COLORS.tealDark : COLORS.teal}
        dark={isPartB}
      />

      {!isPartB ? (
        /* PART A: 3D Perspective Carousel */
        <AbsoluteFill style={{ opacity: partAEnter }}>
          {/* Index Counter Badge under top-right chrome */}
          <div
            style={{
              position: "absolute",
              top: 96,
              right: 72,
              display: "flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: COLORS.paperCard,
              border: `1px solid ${COLORS.line}`,
              borderRadius: 999,
              padding: "10px 20px",
              zIndex: 26,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                color: COLORS.teal,
              }}
            >
              {activeWorkNum}
            </span>
            <span style={{ color: COLORS.lineStrong }}>|</span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.ink,
              }}
            >
              {activeBadge.title}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: COLORS.inkMuted,
              }}
            >
              {activeBadge.tag}
            </span>
          </div>

          {/* 3D Carousel Stage (Ends cleanly at y=795 above 22% bottom!) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              perspective: 1600,
            }}
          >
            {/* Card 1: Waroeng Kopi Sedap */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 495,
                width: 980,
                height: 552,
                transform: `translate(-50%, -50%) translate3d(${interpolate(carouselShift, [0, 1], [0, -760])}px, 0, ${interpolate(carouselShift, [0, 1], [0, -240])}px) rotateY(${interpolate(carouselShift, [0, 1], [0, 22])}deg) scale(${interpolate(carouselShift, [0, 1], [1, 0.78])})`,
                opacity: interpolate(carouselShift, [0, 1], [1, 0.58]),
                filter: carouselShift > 0.25 ? `blur(${carouselShift * 2.5}px)` : undefined,
                borderRadius: 18,
                overflow: "hidden",
                border: `1.5px solid ${COLORS.lineStrong}`,
                backgroundColor: COLORS.obsidian,
                boxShadow: "0 36px 80px -24px rgba(20, 20, 22, 0.28)",
                zIndex: carouselShift < 0.5 ? 20 : 12,
              }}
            >
              <OffthreadVideo
                src={staticFile("media/waroeng-kopi.mp4")}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.03)" }}
              />
            </div>

            {/* Card 2: KalaNikah */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 495,
                width: 980,
                height: 552,
                transform: `translate(-50%, -50%) translate3d(${interpolate(carouselShift, [0, 1], [760, 0])}px, 0, ${interpolate(carouselShift, [0, 1], [-240, 0])}px) rotateY(${interpolate(carouselShift, [0, 1], [-22, 0])}deg) scale(${interpolate(carouselShift, [0, 1], [0.78, 1])})`,
                opacity: interpolate(carouselShift, [0, 1], [0.58, 1]),
                filter: carouselShift < 0.75 ? `blur(${(1 - carouselShift) * 2.5}px)` : undefined,
                borderRadius: 18,
                overflow: "hidden",
                border: `1.5px solid ${COLORS.lineStrong}`,
                backgroundColor: COLORS.obsidian,
                boxShadow: "0 36px 80px -24px rgba(20, 20, 22, 0.28)",
                zIndex: carouselShift >= 0.5 ? 20 : 12,
              }}
            >
              <OffthreadVideo
                src={staticFile("media/kalanikah.mp4")}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.02)" }}
              />
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        /* PART B: 3-Column Triptych Accordion on Carbon Obsidian */
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 72,
              right: 72,
              top: 205,
              height: 585, // Ends at y=790 (above 22% bottom safe zone!)
              display: "flex",
              flexDirection: "row",
              gap: 18,
            }}
          >
            {panels.map((panel, i) => {
              const isActive = i === activeIdx;
              const pct = widthPcts[i];
              return (
                <div
                  key={panel.idx}
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    borderRadius: 18,
                    overflow: "hidden",
                    position: "relative",
                    border: isActive
                      ? `2px solid ${panel.accent}`
                      : `1px solid ${COLORS.obsidianLine}`,
                    backgroundColor: COLORS.obsidianSurface,
                    boxShadow: isActive
                      ? `0 28px 64px -18px rgba(0,0,0,0.85), 0 0 36px -14px ${panel.accent}`
                      : "none",
                  }}
                >
                  <Sequence from={287} durationInFrames={227} layout="none">
                    <OffthreadVideo
                      src={staticFile(panel.video)}
                      muted
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: isActive ? "brightness(1.02)" : "brightness(0.45) grayscale(0.25)",
                        transform: isActive ? "scale(1.04)" : "scale(1.0)",
                      }}
                    />
                  </Sequence>

                  {/* Subtle top/bottom gradient scrim inside panel */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: isActive
                        ? "linear-gradient(to top, rgba(12,12,18,0.88) 0%, transparent 42%)"
                        : "rgba(12,12,18,0.45)",
                    }}
                  />

                  {/* Active Label vs Collapsed Vertical Label */}
                  {isActive ? (
                    <div
                      style={{
                        position: "absolute",
                        left: 28,
                        right: 28,
                        bottom: 24,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 13,
                            fontWeight: 600,
                            color: panel.accent,
                            letterSpacing: "0.1em",
                          }}
                        >
                          PORTFOLIO CUSTOM · {panel.idx}
                        </span>
                        <h3
                          style={{
                            margin: "6px 0 0 0",
                            fontFamily: FONTS.display,
                            fontSize: 36,
                            fontWeight: 700,
                            color: "#FFFFFF",
                          }}
                        >
                          {panel.title}
                        </h3>
                      </div>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          color: COLORS.obsidianSecondary,
                          backgroundColor: "rgba(18,18,24,0.78)",
                          padding: "6px 14px",
                          borderRadius: 999,
                          border: `1px solid ${COLORS.obsidianLine}`,
                        }}
                      >
                        {panel.sub}
                      </span>
                    </div>
                  ) : (
                    <div
                      style={{
                        position: "absolute",
                        bottom: 28,
                        left: "50%",
                        transform: "translateX(-50%)",
                        textAlign: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 16,
                          fontWeight: 600,
                          color: COLORS.obsidianSecondary,
                        }}
                      >
                        {panel.idx}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* Organic Light-Flash Portal Bloom out into Scene 08 */}
      {flashBloom > 0 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 74% 48%, rgba(255,255,255,${flashBloom}) 0%, rgba(192,132,252,${flashBloom * 0.9}) 40%, rgba(18,18,24,${flashBloom}) 100%)`,
            zIndex: 45,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
