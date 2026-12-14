import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { GlobalChrome } from "../components/GlobalChrome";
import { TIMELINE } from "../config/theme";
import { Scene01Hook } from "../scenes/Scene01Hook";
import { Scene02Ignition } from "../scenes/Scene02Ignition";
import { Scene03Contrast } from "../scenes/Scene03Contrast";
import { Scene04Metrics } from "../scenes/Scene04Metrics";
import { Scene05Data3D } from "../scenes/Scene05Data3D";
import { Scene06DesignSlots } from "../scenes/Scene06DesignSlots";
import { Scene07WebShowcase } from "../scenes/Scene07WebShowcase";
import { Scene08MotionHost } from "../scenes/Scene08MotionHost";
import { Scene09Finale } from "../scenes/Scene09Finale";

function getChapterState(frame: number): { darkMode: boolean; chapterCode: string } {
  if (frame < 150) return { darkMode: false, chapterCode: "ACT I · HOOK" };
  if (frame < 312) return { darkMode: false, chapterCode: "ACT I · IGNITION" };
  if (frame < 412) return { darkMode: true, chapterCode: "ACT II · CONTRAST" };
  if (frame < 480) return { darkMode: false, chapterCode: "ACT II · IMPACT" };
  if (frame < 630) return { darkMode: false, chapterCode: "ACT II · METRICS" };
  if (frame < 973) return { darkMode: true, chapterCode: "THE ROCKET DESIGN" };
  if (frame < 1259) return { darkMode: false, chapterCode: "THE ROCKET DESIGN" };
  if (frame < 1546) return { darkMode: false, chapterCode: "THE ROCKET DESIGN" };
  if (frame < 1773) return { darkMode: true, chapterCode: "THE ROCKET DESIGN" };
  if (frame < 2314) return { darkMode: true, chapterCode: "THE ROCKET DESIGN" };
  return { darkMode: false, chapterCode: "ACT IV · FINALE" };
}

export type DesignSlotsInput = {
  brandIdentity?: string | null;
  pitchDeck?: string | null;
  companyProfile?: string | null;
};

export type RocketShowreelProps = {
  designSlots?: DesignSlotsInput;
};

export const RocketShowreel: React.FC<RocketShowreelProps> = ({ designSlots }) => {
  const frame = useCurrentFrame();
  const { darkMode, chapterCode } = getChapterState(frame);

  return (
    <AbsoluteFill>
      {/* Master 48kHz Loudnorm Audio Mix */}
      <Audio src={staticFile("audio/master-mix.wav")} />

      <Sequence from={TIMELINE.scene01.from} durationInFrames={TIMELINE.scene01.duration}>
        <Scene01Hook />
      </Sequence>

      <Sequence from={TIMELINE.scene02.from} durationInFrames={TIMELINE.scene02.duration}>
        <Scene02Ignition />
      </Sequence>

      <Sequence from={TIMELINE.scene03.from} durationInFrames={TIMELINE.scene03.duration}>
        <Scene03Contrast />
      </Sequence>

      <Sequence from={TIMELINE.scene04.from} durationInFrames={TIMELINE.scene04.duration}>
        <Scene04Metrics />
      </Sequence>

      <Sequence from={TIMELINE.scene05.from} durationInFrames={TIMELINE.scene05.duration}>
        <Scene05Data3D />
      </Sequence>

      <Sequence from={TIMELINE.scene06.from} durationInFrames={TIMELINE.scene06.duration}>
        <Scene06DesignSlots designSlots={designSlots} />
      </Sequence>

      <Sequence from={TIMELINE.scene07.from} durationInFrames={TIMELINE.scene07.duration}>
        <Scene07WebShowcase />
      </Sequence>

      <Sequence from={TIMELINE.scene08.from} durationInFrames={TIMELINE.scene08.duration}>
        <Scene08MotionHost />
      </Sequence>

      <Sequence from={TIMELINE.scene09.from} durationInFrames={TIMELINE.scene09.duration}>
        <Scene09Finale />
      </Sequence>

      <GlobalChrome darkMode={darkMode} chapterCode={chapterCode} />
    </AbsoluteFill>
  );
};
