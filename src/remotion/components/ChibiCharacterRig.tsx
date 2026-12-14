import React, { useId } from "react";
import { Img, staticFile } from "remotion";

export type ChibiPoseId =
  | "explain"
  | "thinking"
  | "surprised"
  | "smile"
  | "serious"
  | "shush";

export type ChibiPoseMeta = {
  id: ChibiPoseId;
  label: string;
};

export const CHIBI_POSES: ChibiPoseMeta[] = [
  { id: "explain", label: "EXPLAIN" },
  { id: "thinking", label: "THINK" },
  { id: "surprised", label: "SURPRISE" },
  { id: "smile", label: "SMILE" },
  { id: "serious", label: "SERIOUS" },
  { id: "shush", label: "SHUSH" },
];

const SPRITE_W = 589;
const SPRITE_H = 1000;
const MOUTH_U = 0.4541;
const MOUTH_V = 0.4559;

// Deterministic blink schedule (seconds from start of presenter clip)
const BLINK_TIMES: number[] = (() => {
  const times: number[] = [];
  for (let t = 1.45; t < 60; t += 2.6 + (Math.sin(t * 12.7) + 1) * 0.55) {
    times.push(t);
  }
  return times;
})();

function getBlinkAlpha(timeSec: number): number {
  for (const b of BLINK_TIMES) {
    const dt = timeSec - b;
    if (dt >= 0 && dt <= 0.16) {
      if (dt < 0.06) return dt / 0.06;
      if (dt < 0.1) return 1.0;
      return Math.max(0, 1 - (dt - 0.1) / 0.06);
    }
  }
  return 0;
}

/**
 * Deterministic speech energy & vowel shape generator synced to timeline time.
 */
export function getDeterministicSpeech(timeSec: number): {
  rmsEnergy: number;
  zcr: number;
} {
  // Natural speech cadence with brief natural breath pauses
  const phraseGate = Math.sin(timeSec * 2.1 + 0.6) > -0.68 ? 1 : 0;
  if (phraseGate === 0) {
    return { rmsEnergy: 0.02, zcr: 0.06 };
  }
  const syllable =
    0.42 +
    0.34 * Math.abs(Math.sin(timeSec * 14.5)) +
    0.22 * Math.sin(timeSec * 23.0 + 1.1);
  const rmsEnergy = Math.max(0.05, Math.min(1.0, syllable));
  const zcr = 0.07 + 0.13 * (0.5 + 0.5 * Math.sin(timeSec * 9.4 + 0.4));
  return { rmsEnergy, zcr };
}

type ChibiCharacterRigProps = {
  activePose: ChibiPoseId;
  prevPose?: ChibiPoseId;
  poseBlend?: number;
  sincePoseChangeSec?: number;
  timeSec: number;
  rmsEnergy: number;
  zcr?: number;
  height?: number;
};

/**
 * Deterministic Remotion port of ChibiCharacter (`chibi_component.js`):
 * 6 transparent poses + blink overlay + procedural audio-driven anime mouth.
 */
export const ChibiCharacterRig: React.FC<ChibiCharacterRigProps> = ({
  activePose,
  prevPose,
  poseBlend = 1,
  sincePoseChangeSec = 1,
  timeSec,
  rmsEnergy,
  zcr = 0.09,
  height = 500,
}) => {
  const clipId = useId().replace(/:/g, "");
  const width = height * (SPRITE_W / SPRITE_H);

  // Smooth calm organic breathing, sway, lean, and pose settle bounce
  const talkActive = rmsEnergy > 0.08 ? 1 : 0;
  const headAngleRad =
    Math.sin(timeSec * 1.9) * 0.022 * talkActive +
    Math.sin(timeSec * 0.55) * 0.011;
  const headAngleDeg = (headAngleRad * 180) / Math.PI;
  const breathY = Math.sin(timeSec * 1.65) * 4.0;
  const swayX = Math.sin(timeSec * 0.62) * 4.5;
  const settleBounce =
    Math.exp(-Math.max(0, sincePoseChangeSec) * 10) *
    Math.sin(Math.max(0, sincePoseChangeSec) * 16) *
    0.018;
  const scaleY = 1 + Math.sin(timeSec * 1.65) * 0.008 + settleBounce;

  const blinkA = activePose !== "smile" ? getBlinkAlpha(timeSec) : 0;
  const showCrossfade =
    prevPose && prevPose !== activePose && poseBlend < 0.99;

  // Mouth geometry in native 589x1000 sprite SVG space
  const s = SPRITE_W / 260;
  const shiftX = activePose === "shush" ? 8 * s : 0;
  const mx = MOUTH_U * SPRITE_W + shiftX;
  const my = MOUTH_V * SPRITE_H;
  const strokeW = Math.max(1.8, 2.2 * s);

  const openH = Math.min(10.5, 3 + rmsEnergy * 7.5) * s;
  const rx = (zcr > 0.16 ? 10.5 : rmsEnergy > 0.55 ? 9.5 : 8.0) * s;
  const ry = zcr > 0.16 ? Math.max(3 * s, openH * 0.65) : openH;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transformOrigin: "50% 100%",
        transform: `translate3d(${swayX}px, ${-breathY}px, 0) rotate(${headAngleDeg}deg) scale(1, ${scaleY})`,
      }}
    >
      {/* Pose Crossfade */}
      {showCrossfade ? (
        <>
          <Img
            src={staticFile(`images/chibi/pose_${prevPose}.png`)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              opacity: 1 - poseBlend,
            }}
          />
          <Img
            src={staticFile(`images/chibi/pose_${activePose}.png`)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              opacity: poseBlend,
            }}
          />
        </>
      ) : (
        <Img
          src={staticFile(`images/chibi/pose_${activePose}.png`)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      )}

      {/* Natural Blink Overlay */}
      {blinkA > 0.02 && (
        <Img
          src={staticFile("images/chibi/pose_blink_eyes.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: blinkA,
          }}
        />
      )}

      {/* Procedural Anime Lip-Sync Mouth */}
      <svg
        viewBox={`0 0 ${SPRITE_W} ${SPRITE_H}`}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <defs>
          <clipPath id={`mouth-clip-${clipId}`}>
            <ellipse cx={0} cy={2 * s} rx={rx} ry={ry} />
          </clipPath>
        </defs>

        <g
          transform={`translate(${mx}, ${my})`}
          stroke="#4a2c26"
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {rmsEnergy < 0.08 ? (
            activePose === "smile" ? (
              <path
                d={`M ${-10 * s} ${-1.2 * s} Q 0 ${6.8 * s} ${10 * s} ${-1.2 * s}`}
                fill="none"
              />
            ) : activePose === "surprised" ? (
              <ellipse
                cx={0}
                cy={2 * s}
                rx={5.2 * s}
                ry={6.2 * s}
                fill="#e88990"
              />
            ) : activePose === "thinking" ? (
              <path
                d={`M ${-6.5 * s} ${1.5 * s} Q 0 ${-1.5 * s} ${6.5 * s} ${1.5 * s}`}
                fill="none"
              />
            ) : (
              <path
                d={`M ${-7.5 * s} ${0.2 * s} Q 0 ${3.2 * s} ${7.5 * s} ${0.2 * s}`}
                fill="none"
              />
            )
          ) : (
            <>
              <ellipse cx={0} cy={2 * s} rx={rx} ry={ry} fill="#8c3a42" />
              {ry > 4.2 * s && (
                <g clipPath={`url(#mouth-clip-${clipId})`}>
                  <ellipse
                    cx={0}
                    cy={2 * s + ry * 0.62}
                    rx={rx * 0.75}
                    ry={ry * 0.55}
                    fill="#e88990"
                    stroke="none"
                  />
                </g>
              )}
              <ellipse cx={0} cy={2 * s} rx={rx} ry={ry} fill="none" />
            </>
          )}
        </g>
      </svg>
    </div>
  );
};
