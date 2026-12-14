import React from "react";
import {
  AbsoluteFill,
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
import { CINEMA_EASE, COLORS, FONTS, SPRINGS } from "../config/theme";

const BEAT8B_POSES: ChibiPoseId[] = ["explain", "thinking", "surprised", "smile"];

/**
 * Scene 08 — 04 AMPLIFY: Animasi, Edukasi & Sistem Karakter Chibi (29.5s - 37.5s | f1770 - f2250 local 0..480)
 * Beat 8A (0..198f): 3 Tilted 3D Phone Mockups playing Daily Educational Reels + Karaoke Auto-Caption Pill
 * Beat 8B (198..360f): 3D Orbital Pan -> Custom Chibi Character System (multi-pose, lip-sync, blink, 6-pose matrix)
 * Beat 8C (360..480f): 3 Rapid Beat-Sync Hype Cuts (30f each) + 4-Discipline Color Ribbons Singularity
 */
export const Scene08MotionHost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle top timeline editor playhead hairline
  const playheadPct = interpolate(frame, [0, 541], [0, 100]);

  const panToHost = interpolate(frame, [164, 194], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isBeat8C = frame >= 400;

  // Beat 8A phone entry springs
  const phoneLeft = spring({ frame: Math.max(0, frame - 8), fps, config: SPRINGS.EDITORIAL_HEAVY });
  const phoneCenter = spring({ frame: Math.max(0, frame - 2), fps, config: SPRINGS.EDITORIAL_HEAVY });
  const phoneRight = spring({ frame: Math.max(0, frame - 14), fps, config: SPRINGS.EDITORIAL_HEAVY });

  // During Beat 8B, phones shift left & tuck into an angled studio monitor wall
  const phonesGroupX = interpolate(panToHost, [0, 1], [0, -520]);
  const phonesGroupScale = interpolate(panToHost, [0, 1], [1.0, 0.7]);
  const phonesGroupOpacity = interpolate(panToHost, [0, 1], [1.0, 0.42]);

  // Karaoke word highlight cycle in Beat 8A
  const karaokeWords = ["ANIMASI", "EDUKASI", "INFOGRAFIS", "&", "AUTO-CAPTION"];
  const activeWordIdx = Math.floor((frame / 22) % karaokeWords.length);

  // Beat 8B: Custom Chibi Character Rig state (57f = exact 2-beat kicks across f172..400)
  const localHostFrame = Math.max(0, frame - 172);
  const localHostSec = localHostFrame / fps;
  const poseSlot = Math.min(3, Math.floor(localHostFrame / 57));
  const activePose = BEAT8B_POSES[poseSlot];
  const prevPose = poseSlot > 0 ? BEAT8B_POSES[poseSlot - 1] : activePose;
  const frameInPose = localHostFrame - poseSlot * 57;
  const poseBlend = Math.min(1, frameInPose / 11);
  const sincePoseChangeSec = frameInPose / fps;

  const { rmsEnergy, zcr } = getDeterministicSpeech(localHostSec);

  const hostEnter = spring({
    frame: Math.max(0, frame - 172),
    fps,
    config: SPRINGS.EDITORIAL_HEAVY,
  });

  // Beat 8C: 3 Beat-Sync Cuts (f400-435, f435-470, f470-505) + Ribbon Collapse (f505-541)
  const localC = Math.max(0, frame - 400);
  const cutIndex = localC < 35 ? 0 : localC < 70 ? 1 : localC < 105 ? 2 : 3;
  const hypeClips = [
    { video: "media/advan-3d.mp4", stamp: "3D PRODUCT MOTION", sub: "EXPLODED HARDWARE · THREE.JS", color: COLORS.violetDark },
    { video: "media/nusa-meridian.mp4", stamp: "CORPORATE SHOWCASE", sub: "INTERACTIVE TRADE LANES", color: COLORS.tealDark },
    { video: "media/zero-hour.mp4", stamp: "60FPS WEBGL CINEMATICS", sub: "CHRONO KINEMATICS · SPACE HUD", color: COLORS.limeDark },
  ];

  // Ribbon Singularity (f505 - f541 local) landing right on 38.57s final kick!
  const collapseProgress = interpolate(frame, [505, 541], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // White-Violet Singularity Flash into Scene 09
  const endFlash = interpolate(frame, [527, 541], [0, 1], {
    easing: CINEMA_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      {/* Ambient Orchid + Lime Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 60% 42%, rgba(192,132,252,0.16) 0%, rgba(166,230,52,0.06) 48%, transparent 72%)",
        }}
      />

      {/* Subtle 2px Top Editor Playhead Line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: "rgba(255,255,255,0.08)",
          zIndex: 40,
        }}
      >
        <div
          style={{
            width: `${playheadPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${COLORS.violetDark}, ${COLORS.orchidDark}, ${COLORS.limeDark})`,
          }}
        />
      </div>

      {/* Chapter Header */}
      <ChapterHeader
        code="04 AMPLIFY"
        title={
          isBeat8C
            ? "3D & Beat-Sync Showreel"
            : panToHost > 0.45
              ? "Sistem Karakter & Maskot"
              : "Animasi Edukasi Harian"
        }
        subtitle={
          isBeat8C
            ? "124 BPM LOCKED · 60 FPS MASTER"
            : panToHost > 0.45
              ? "CUSTOM CHIBI RIG · AUTO LIP-SYNC · MULTI-POSE"
              : "REELS 9:16 · INFOGRAFIS · AUTO-CAPTION"
        }
        accentColor={COLORS.orchidDark}
        dark={true}
      />

      {/* =================================================================== */}
      {/* BEATS 8A + 8B: 3-PHONE EDU WALL -> CUSTOM CHIBI CHARACTER SYSTEM    */}
      {/* =================================================================== */}
      {!isBeat8C && (
        <AbsoluteFill>
          {/* 3-Phone Educational Reels Wall */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              perspective: 1500,
              transform: `translateX(${phonesGroupX}px) scale(${phonesGroupScale})`,
              opacity: phonesGroupOpacity,
              filter: panToHost > 0.2 ? `blur(${panToHost * 1.8}px)` : undefined,
            }}
          >
            {[
              {
                src: "media/edukasi-silika.mp4",
                x: -365,
                rotY: 16,
                scale: 0.9,
                enter: phoneLeft,
                z: 14,
                glow: "rgba(155,107,255,0.28)",
              },
              {
                src: "media/edukasi-gemini.mp4",
                x: 0,
                rotY: 0,
                scale: 1.0,
                enter: phoneCenter,
                z: 22,
                glow: "rgba(192,132,252,0.45)",
              },
              {
                src: "media/edukasi-bpjs.mp4",
                x: 365,
                rotY: -16,
                scale: 0.9,
                enter: phoneRight,
                z: 14,
                glow: "rgba(166,230,52,0.25)",
              },
            ].map((phone) => (
              <div
                key={phone.src}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 472,
                  width: 300,
                  height: 534,
                  zIndex: phone.z,
                  opacity: phone.enter,
                  transform: `translate(-50%, -50%) translateX(${phone.x}px) rotateY(${phone.rotY}deg) scale(${phone.scale * interpolate(phone.enter, [0, 1], [0.88, 1])})`,
                  borderRadius: 34,
                  padding: 8,
                  backgroundColor: "#0D0D12",
                  border: `2px solid ${phone.z > 18 ? COLORS.orchidDark : COLORS.obsidianLine}`,
                  boxShadow: `0 30px 64px rgba(0,0,0,0.85), 0 0 42px -12px ${phone.glow}`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 26,
                    overflow: "hidden",
                    backgroundColor: "#000",
                  }}
                >
                  <OffthreadVideo
                    src={staticFile(phone.src)}
                    muted
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Beat 8A Karaoke Auto-Caption Pill */}
          {panToHost < 0.7 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 242,
                transform: "translateX(-50%)",
                opacity:
                  interpolate(panToHost, [0, 0.5], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }) * phoneCenter,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "rgba(26, 26, 36, 0.92)",
                border: `1px solid ${COLORS.obsidianLine}`,
                borderRadius: 999,
                padding: "10px 22px",
                zIndex: 30,
              }}
            >
              {karaokeWords.map((word, idx) => (
                <span
                  key={word}
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: 6,
                    backgroundColor:
                      idx === activeWordIdx ? COLORS.violet : "transparent",
                    color:
                      idx === activeWordIdx ? "#FFFFFF" : COLORS.obsidianSecondary,
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          )}

          {/* Beat 8B: Custom Chibi Character System Spotlight */}
          {panToHost > 0.05 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: panToHost,
                zIndex: 25,
              }}
            >
              {/* Concentric Audio Spectrum Halo Behind Chibi */}
              <svg
                width="520"
                height="520"
                viewBox="0 0 520 520"
                style={{
                  position: "absolute",
                  left: 1005,
                  top: 470,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <circle
                  cx="260"
                  cy="260"
                  r="205"
                  fill="none"
                  stroke={COLORS.violetDark}
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  opacity="0.55"
                />
                {Array.from({ length: 48 }).map((_, idx) => {
                  const angle = (idx / 48) * Math.PI * 2;
                  const pulse =
                    10 +
                    rmsEnergy * 24 * Math.abs(Math.sin(frame * 0.25 + idx * 0.75));
                  const r1 = 214;
                  const r2 = r1 + pulse;
                  return (
                    <line
                      key={idx}
                      x1={260 + Math.cos(angle) * r1}
                      y1={260 + Math.sin(angle) * r1}
                      x2={260 + Math.cos(angle) * r2}
                      y2={260 + Math.sin(angle) * r2}
                      stroke={idx % 3 === 0 ? COLORS.limeDark : COLORS.orchidDark}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      opacity="0.82"
                    />
                  );
                })}
              </svg>

              {/* Soft Ground Shadow Pedestal at Chibi's Feet */}
              <div
                style={{
                  position: "absolute",
                  left: 1005,
                  top: 722,
                  width: 240,
                  height: 36,
                  borderRadius: "999px",
                  transform: "translate(-50%, -50%)",
                  background:
                    "radial-gradient(ellipse at center, rgba(155,107,255,0.45) 0%, rgba(18,18,24,0) 72%)",
                  filter: "blur(6px)",
                }}
              />

              {/* Live Chibi Character Rig (Full Head-to-Shoe, Multi-Pose + Lip-Sync) */}
              <div
                style={{
                  position: "absolute",
                  left: 1005,
                  top: 478,
                  transform: `translate(-50%, -50%) scale(${interpolate(hostEnter, [0, 1], [0.86, 1])})`,
                  filter: "drop-shadow(0 18px 34px rgba(155,107,255,0.34))",
                }}
              >
                <ChibiCharacterRig
                  activePose={activePose}
                  prevPose={prevPose}
                  poseBlend={poseBlend}
                  sincePoseChangeSec={sincePoseChangeSec}
                  timeSec={localHostSec}
                  rmsEnergy={rmsEnergy}
                  zcr={zcr}
                  height={490}
                />
              </div>

              {/* Right Broadcast Card + 6-Pose Character Matrix (Top 78% Safe Zone) */}
              <div
                style={{
                  position: "absolute",
                  left: 1295,
                  top: 205,
                  width: 550,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `translateX(${interpolate(hostEnter, [0, 1], [50, 0])}px)`,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignSelf: "flex-start",
                    alignItems: "center",
                    gap: 10,
                    backgroundColor: COLORS.obsidianSurface,
                    border: `1px solid ${COLORS.limeDark}`,
                    borderRadius: 999,
                    padding: "8px 18px",
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: 999,
                      backgroundColor: COLORS.limeDark,
                      opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0.4,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: "0.09em",
                      color: COLORS.obsidianInk,
                    }}
                  >
                    ● LIVE RIG · CUSTOM CHARACTER SYSTEM
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: "rgba(26, 26, 36, 0.92)",
                    backdropFilter: "blur(12px)",
                    border: `1px solid ${COLORS.obsidianLine}`,
                    borderRadius: 16,
                    padding: "22px 24px",
                    boxShadow: "0 24px 52px rgba(0,0,0,0.6)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 12,
                        color: COLORS.orchidDark,
                        letterSpacing: "0.08em",
                      }}
                    >
                      PEMBAWA ACARA &amp; MASKOT BRAND
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 12,
                        fontWeight: 600,
                        color: COLORS.limeDark,
                      }}
                    >
                      POSE: {activePose.toUpperCase()}
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: FONTS.display,
                      fontSize: 30,
                      fontWeight: 700,
                      color: COLORS.obsidianInk,
                      lineHeight: 1.15,
                    }}
                  >
                    Sistem Karakter &amp; Maskot Custom.
                  </div>

                  <p
                    style={{
                      margin: "10px 0 0 0",
                      fontFamily: FONTS.sans,
                      fontSize: 16,
                      lineHeight: 1.45,
                      color: COLORS.obsidianSecondary,
                    }}
                  >
                    Buatkan karakter unik untuk brand &amp; edukasi — 6+ pose ekspresi, auto lip-sync suara &amp; kedipan alami.
                  </p>

                  {/* Speech-Driven Audio Waveform Bars */}
                  <div
                    style={{
                      marginTop: 16,
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      height: 30,
                    }}
                  >
                    {Array.from({ length: 24 }).map((_, idx) => {
                      const hPct =
                        18 +
                        rmsEnergy *
                          82 *
                          Math.abs(Math.sin(frame * 0.3 + idx * 0.65));
                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            height: `${Math.min(100, hPct)}%`,
                            borderRadius: 99,
                            backgroundColor:
                              idx % 4 === 0 ? COLORS.limeDark : COLORS.violetDark,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* 6-Pose Character Switcher Matrix */}
                  <div
                    style={{
                      marginTop: 18,
                      display: "grid",
                      gridTemplateColumns: "repeat(6, 1fr)",
                      gap: 8,
                    }}
                  >
                    {CHIBI_POSES.map((pose) => {
                      const isCurrent = pose.id === activePose;
                      return (
                        <div
                          key={pose.id}
                          style={{
                            borderRadius: 10,
                            padding: 5,
                            backgroundColor: isCurrent
                              ? "rgba(166, 230, 52, 0.14)"
                              : COLORS.obsidianElevated,
                            border: isCurrent
                              ? `1.5px solid ${COLORS.limeDark}`
                              : `1px solid ${COLORS.obsidianLine}`,
                            transform: isCurrent ? "scale(1.06)" : "scale(1)",
                            boxShadow: isCurrent
                              ? "0 0 18px rgba(166,230,52,0.28)"
                              : "none",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              width: "100%",
                              height: 60,
                              borderRadius: 6,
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
                              marginTop: 4,
                              fontFamily: FONTS.mono,
                              fontSize: 9,
                              fontWeight: 600,
                              letterSpacing: "0.04em",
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
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 8C: 3 RAPID BEAT-SYNC HYPE CUTS + 4-RIBBON SINGULARITY          */}
      {/* =================================================================== */}
      {isBeat8C && cutIndex < 3 && (
        <AbsoluteFill>
          {(() => {
            const clip = hypeClips[cutIndex];
            const cutLocal = localC - cutIndex * 35;
            const cutPop = spring({ frame: cutLocal, fps, config: SPRINGS.IMPACT_POP });
            return (
              <div
                style={{
                  position: "absolute",
                  left: 120,
                  right: 120,
                  top: 205,
                  height: 585,
                  borderRadius: 18,
                  overflow: "hidden",
                  border: `2px solid ${clip.color}`,
                  transform: `scale(${interpolate(cutPop, [0, 1], [1.08, 1.0])})`,
                  boxShadow: `0 32px 72px rgba(0,0,0,0.85), 0 0 42px -12px ${clip.color}`,
                }}
              >
                <Sequence key={clip.video} from={400 + cutIndex * 35} durationInFrames={40} layout="none">
                  <OffthreadVideo
                    src={staticFile(clip.video)}
                    muted
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Sequence>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(12,12,18,0.85) 0%, transparent 45%)",
                  }}
                />
                <div style={{ position: "absolute", left: 32, bottom: 26 }}>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 600,
                      color: clip.color,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {clip.sub}
                  </span>
                  <h3
                    style={{
                      margin: "6px 0 0 0",
                      fontFamily: FONTS.display,
                      fontSize: 44,
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    {clip.stamp}
                  </h3>
                </div>
              </div>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* Ribbon Collapse Singularity into White-Violet Flash (f450 - f480 local) */}
      {isBeat8C && cutIndex === 3 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          {[COLORS.violetDark, COLORS.limeDark, COLORS.tealDark, COLORS.orchidDark].map(
            (color, idx) => {
              const angle = idx * 90 + collapseProgress * 260;
              const radius = interpolate(collapseProgress, [0, 1], [480, 0]);
              const rad = (angle * Math.PI) / 180;
              return (
                <div
                  key={color}
                  style={{
                    position: "absolute",
                    left: 960 + Math.cos(rad) * radius,
                    top: 460 + Math.sin(rad) * radius,
                    width: interpolate(collapseProgress, [0, 1], [320, 24]),
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: color,
                    transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                    boxShadow: `0 0 36px ${color}`,
                  }}
                />
              );
            }
          )}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#FFFFFF",
              opacity: endFlash,
              zIndex: 45,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
