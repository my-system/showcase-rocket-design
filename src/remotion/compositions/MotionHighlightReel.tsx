import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChapterHeader } from "../components/ChapterHeader";
import {
  CHIBI_POSES,
  ChibiCharacterRig,
  type ChibiPoseId,
  getDeterministicSpeech,
} from "../components/ChibiCharacterRig";
import { GlobalChrome } from "../components/GlobalChrome";
import { CINEMA_EASE, COLORS, FONTS, MOTION_REEL_TIMELINE, SPRINGS } from "../config/theme";

const MotionIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRINGS.EDITORIAL_HEAVY });
  const pill = spring({ frame: Math.max(0, frame - 16), fps, config: SPRINGS.IMPACT_POP });
  const exitZoom = interpolate(frame, [92, 114], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidian,
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(exitZoom, [0.5, 1], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `scale(${interpolate(exitZoom, [0, 1], [1, 1.25])})`,
      }}
    >
      <div style={{ textAlign: "center", opacity: enter }}>
        <span
          style={{
            display: "inline-block",
            backgroundColor: COLORS.orchidDark,
            color: "#0B0D11",
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.1em",
            padding: "6px 16px",
            borderRadius: 6,
          }}
        >
          04 AMPLIFY · MOTION STUDIO
        </span>
        <h1
          style={{
            margin: "24px 0 0 0",
            fontFamily: FONTS.display,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: "-0.035em",
            color: COLORS.obsidianInk,
          }}
        >
          ANIMASI EDUKASI,
          <br />
          KARAKTER &amp;{" "}
          <span
            style={{
              backgroundColor: COLORS.violet,
              color: "#FFFFFF",
              fontFamily: FONTS.serifItalic,
              fontStyle: "italic",
              padding: "6px 34px 14px 30px",
              borderRadius: 999,
              display: "inline-block",
              transform: `scale(${pill})`,
            }}
          >
            Motion 60fps.
          </span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};

const MotionEduReels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRINGS.EDITORIAL_HEAVY });
  const phones = [
    { src: "media/edukasi-silika.mp4", x: -370, rotY: 16, scale: 0.9 },
    { src: "media/edukasi-gemini.mp4", x: 0, rotY: 0, scale: 1.02 },
    { src: "media/edukasi-bpjs.mp4", x: 370, rotY: -16, scale: 0.9 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      <ChapterHeader
        code="04.A EDUKASI"
        title="Video Edukasi &amp; Infografis Harian"
        subtitle="REELS 9:16 · AUTO-CAPTION · VOICE SYNC"
        accentColor={COLORS.orchidDark}
        dark={true}
      />
      <div style={{ position: "absolute", inset: 0, perspective: 1500, opacity: enter }}>
        {phones.map((p) => (
          <div
            key={p.src}
            style={{
              position: "absolute",
              left: "50%",
              top: 525,
              width: 310,
              height: 552,
              transform: `translate(-50%, -50%) translateX(${p.x}px) rotateY(${p.rotY}deg) scale(${p.scale})`,
              borderRadius: 34,
              padding: 8,
              backgroundColor: "#0D0D12",
              border: `2px solid ${p.x === 0 ? COLORS.orchidDark : COLORS.obsidianLine}`,
              boxShadow: "0 30px 64px rgba(0,0,0,0.8)",
            }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 26, overflow: "hidden" }}>
              <OffthreadVideo
                src={staticFile(p.src)}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const REEL_POSES: ChibiPoseId[] = [
  "explain",
  "serious",
  "thinking",
  "surprised",
  "shush",
  "smile",
];

const MotionHostSpotlight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRINGS.EDITORIAL_HEAVY });
  const timeSec = frame / fps;
  const poseSlot = Math.min(5, Math.floor(frame / 50));
  const activePose = REEL_POSES[poseSlot];
  const prevPose = poseSlot > 0 ? REEL_POSES[poseSlot - 1] : activePose;
  const frameInPose = frame - poseSlot * 50;
  const poseBlend = Math.min(1, frameInPose / 11);
  const { rmsEnergy, zcr } = getDeterministicSpeech(timeSec);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      <ChapterHeader
        code="04.B CHARACTER"
        title="Sistem Karakter &amp; Maskot Custom"
        subtitle="CUSTOM CHIBI RIG · AUTO LIP-SYNC · 6 POSE EKSPRESI"
        accentColor={COLORS.limeDark}
        dark={true}
      />

      <svg
        width="560"
        height="560"
        viewBox="0 0 560 560"
        style={{ position: "absolute", left: 560, top: 530, transform: "translate(-50%, -50%)" }}
      >
        {Array.from({ length: 48 }).map((_, idx) => {
          const angle = (idx / 48) * Math.PI * 2;
          const pulse =
            12 + rmsEnergy * 26 * Math.abs(Math.sin(frame * 0.24 + idx * 0.7));
          return (
            <line
              key={idx}
              x1={280 + Math.cos(angle) * 230}
              y1={280 + Math.sin(angle) * 230}
              x2={280 + Math.cos(angle) * (230 + pulse)}
              y2={280 + Math.sin(angle) * (230 + pulse)}
              stroke={idx % 2 === 0 ? COLORS.limeDark : COLORS.violetDark}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      <div
        style={{
          position: "absolute",
          left: 560,
          top: 795,
          width: 260,
          height: 36,
          borderRadius: "999px",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(ellipse at center, rgba(155,107,255,0.45) 0%, rgba(18,18,24,0) 72%)",
          filter: "blur(6px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 560,
          top: 535,
          transform: `translate(-50%, -50%) scale(${enter})`,
          filter: "drop-shadow(0 18px 34px rgba(155,107,255,0.36))",
        }}
      >
        <ChibiCharacterRig
          activePose={activePose}
          prevPose={prevPose}
          poseBlend={poseBlend}
          sincePoseChangeSec={frameInPose / fps}
          timeSec={timeSec}
          rmsEnergy={rmsEnergy}
          zcr={zcr}
          height={540}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 930,
          top: 255,
          width: 860,
          backgroundColor: COLORS.obsidianSurface,
          border: `1px solid ${COLORS.obsidianLine}`,
          borderRadius: 18,
          padding: 36,
          opacity: enter,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.limeDark }}>
            ● LIVE RIG · CUSTOM CHARACTER SYSTEM
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.orchidDark }}>
            POSE: {activePose.toUpperCase()}
          </span>
        </div>

        <h3
          style={{
            margin: "12px 0 0 0",
            fontFamily: FONTS.display,
            fontSize: 44,
            fontWeight: 700,
            color: COLORS.obsidianInk,
            lineHeight: 1.12,
          }}
        >
          Buatkan Karakter Pembawa Acara Khusus Brand &amp; Konten Edukasi Anda.
        </h3>
        <p
          style={{
            margin: "14px 0 0 0",
            fontFamily: FONTS.sans,
            fontSize: 20,
            color: COLORS.obsidianSecondary,
            lineHeight: 1.48,
          }}
        >
          Lengkap dengan sistem multi-pose, kedipan mata alami, dan auto lip-sync suara untuk produksi harian super cepat.
        </p>

        {/* 6-Pose Character Switcher Matrix */}
        <div
          style={{
            marginTop: 26,
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 12,
          }}
        >
          {CHIBI_POSES.map((pose) => {
            const isCurrent = pose.id === activePose;
            return (
              <div
                key={pose.id}
                style={{
                  borderRadius: 12,
                  padding: 8,
                  backgroundColor: isCurrent
                    ? "rgba(166, 230, 52, 0.14)"
                    : COLORS.obsidianElevated,
                  border: isCurrent
                    ? `2px solid ${COLORS.limeDark}`
                    : `1px solid ${COLORS.obsidianLine}`,
                  transform: isCurrent ? "scale(1.06)" : "scale(1)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 92,
                    borderRadius: 8,
                    overflow: "hidden",
                    backgroundColor: COLORS.obsidian,
                  }}
                >
                  <Img
                    src={staticFile(`images/chibi/pose_${pose.id}.png`)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "50% 16%",
                      opacity: isCurrent ? 1 : 0.65,
                    }}
                  />
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: FONTS.mono,
                    fontSize: 11,
                    fontWeight: 600,
                    color: isCurrent ? COLORS.limeDark : COLORS.obsidianMuted,
                  }}
                >
                  {pose.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MotionHypeCuts: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = frame < 60 ? 0 : frame < 120 ? 1 : 2;
  const clips = [
    { src: "media/advan-3d.mp4", label: "3D PRODUCT EXPLODED MOTION" },
    { src: "media/nusa-meridian.mp4", label: "CORPORATE & TRADE MAP SHOWCASE" },
    { src: "media/zero-hour.mp4", label: "60FPS WEBGL KINEMATICS" },
  ];
  const active = clips[idx];
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: 80 }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 20,
          overflow: "hidden",
          border: `2px solid ${COLORS.violetDark}`,
          position: "relative",
        }}
      >
        <Sequence key={active.src} from={idx * 60} durationInFrames={65} layout="none">
          <OffthreadVideo
            src={staticFile(active.src)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Sequence>
        <div
          style={{
            position: "absolute",
            left: 36,
            bottom: 36,
            backgroundColor: "rgba(18,18,24,0.85)",
            padding: "12px 24px",
            borderRadius: 999,
            border: `1px solid ${COLORS.limeDark}`,
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 600,
            color: COLORS.obsidianInk,
          }}
        >
          {active.label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MotionOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRINGS.EDITORIAL_HEAVY });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        alignItems: "center",
        justifyContent: "center",
        opacity: enter,
      }}
    >
      <Img src={staticFile("assets/logo.png")} style={{ width: 260, height: "auto" }} />
      <h2
        style={{
          margin: "24px 0 0 0",
          fontFamily: FONTS.display,
          fontSize: 64,
          fontWeight: 800,
          color: COLORS.ink,
        }}
      >
        Produksi Animasi 60fps Siap Tayang.
      </h2>
      <p style={{ margin: "12px 0 0 0", fontFamily: FONTS.mono, fontSize: 18, color: COLORS.violet }}>
        THE ROCKET DESIGN · 0822-5970-9316
      </p>
    </AbsoluteFill>
  );
};

export const MotionHighlightReel: React.FC = () => {
  const frame = useCurrentFrame();
  const darkMode = frame < MOTION_REEL_TIMELINE.outro.from;

  return (
    <AbsoluteFill>
      <Audio src={staticFile("audio/motion-reel-mix.wav")} />
      <Sequence from={MOTION_REEL_TIMELINE.intro.from} durationInFrames={MOTION_REEL_TIMELINE.intro.duration}>
        <MotionIntro />
      </Sequence>
      <Sequence from={MOTION_REEL_TIMELINE.eduReels.from} durationInFrames={MOTION_REEL_TIMELINE.eduReels.duration}>
        <MotionEduReels />
      </Sequence>
      <Sequence from={MOTION_REEL_TIMELINE.hostSpotlight.from} durationInFrames={MOTION_REEL_TIMELINE.hostSpotlight.duration}>
        <MotionHostSpotlight />
      </Sequence>
      <Sequence from={MOTION_REEL_TIMELINE.hypeCuts.from} durationInFrames={MOTION_REEL_TIMELINE.hypeCuts.duration}>
        <MotionHypeCuts />
      </Sequence>
      <Sequence from={MOTION_REEL_TIMELINE.outro.from} durationInFrames={MOTION_REEL_TIMELINE.outro.duration}>
        <MotionOutro />
      </Sequence>
      <GlobalChrome darkMode={darkMode} chapterCode="THE ROCKET DESIGN" />
    </AbsoluteFill>
  );
};
