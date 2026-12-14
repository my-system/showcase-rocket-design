import test from "node:test";
import assert from "node:assert/strict";
import {
  COMPOSITIONS,
  MOTION_HIGHLIGHT_CHAPTERS,
  ROCKET_SHOWREEL_CHAPTERS,
  clampFrame,
  formatDurationSeconds,
  formatTimecode,
  getActiveChapter,
  getAdjacentChapterFrame,
  resolveDesignSlotSrc,
} from "./timeline";

test("clampFrame keeps frame within valid composition bounds", () => {
  assert.equal(clampFrame(-20, 2520), 0);
  assert.equal(clampFrame(0, 2520), 0);
  assert.equal(clampFrame(630.8, 2520), 630);
  assert.equal(clampFrame(2520, 2520), 2519);
  assert.equal(clampFrame(9999, 1080), 1079);
  assert.equal(clampFrame(Number.NaN, 1080), 0);
});

test("formatTimecode produces frame-accurate MM:SS:FF strings at 60fps", () => {
  assert.equal(formatTimecode(0, 60), "00:00:00");
  assert.equal(formatTimecode(60, 60), "00:01:00");
  assert.equal(formatTimecode(150, 60), "00:02:30");
  assert.equal(formatTimecode(630, 60), "00:10:30");
  assert.equal(formatTimecode(2519, 60), "00:41:59");
});

test("formatDurationSeconds formats frames as decimal seconds", () => {
  assert.equal(formatDurationSeconds(2520, 60), "42.0s");
  assert.equal(formatDurationSeconds(1080, 60), "18.0s");
  assert.equal(formatDurationSeconds(150, 60), "2.5s");
});

test("chapter timelines cover full composition duration contiguously", () => {
  const showreelLast = ROCKET_SHOWREEL_CHAPTERS[ROCKET_SHOWREEL_CHAPTERS.length - 1];
  assert.equal(
    showreelLast.from + showreelLast.duration,
    COMPOSITIONS.RocketShowreel.durationInFrames
  );

  const motionLast = MOTION_HIGHLIGHT_CHAPTERS[MOTION_HIGHLIGHT_CHAPTERS.length - 1];
  assert.equal(
    motionLast.from + motionLast.duration,
    COMPOSITIONS.MotionHighlightReel.durationInFrames
  );
});

test("getActiveChapter resolves correct scene at boundaries", () => {
  assert.equal(getActiveChapter(ROCKET_SHOWREEL_CHAPTERS, 0)?.id, "scene01");
  assert.equal(getActiveChapter(ROCKET_SHOWREEL_CHAPTERS, 149)?.id, "scene01");
  assert.equal(getActiveChapter(ROCKET_SHOWREEL_CHAPTERS, 150)?.id, "scene02");
  assert.equal(getActiveChapter(ROCKET_SHOWREEL_CHAPTERS, 630)?.id, "scene05");
  assert.equal(getActiveChapter(ROCKET_SHOWREEL_CHAPTERS, 1773)?.id, "scene08");
  assert.equal(getActiveChapter(ROCKET_SHOWREEL_CHAPTERS, 2519)?.id, "scene09");
});

test("getAdjacentChapterFrame handles next and prev with 1s restart threshold", () => {
  // Stepping forward from scene01 -> scene02
  assert.equal(getAdjacentChapterFrame(ROCKET_SHOWREEL_CHAPTERS, 40, "next", 60), 150);
  // Stepping back within first second of scene05 -> scene04
  assert.equal(getAdjacentChapterFrame(ROCKET_SHOWREEL_CHAPTERS, 640, "prev", 60), 480);
  // Stepping back more than 1s into scene05 -> restarts scene05
  assert.equal(getAdjacentChapterFrame(ROCKET_SHOWREEL_CHAPTERS, 750, "prev", 60), 630);
  // Clamping at final chapter
  assert.equal(getAdjacentChapterFrame(ROCKET_SHOWREEL_CHAPTERS, 2400, "next", 60), 2314);
});

test("resolveDesignSlotSrc handles static filenames, blob URLs, data URLs, and null", () => {
  const fakeStatic = (p: string) => `/${p}`;
  assert.equal(resolveDesignSlotSrc(null, fakeStatic), null);
  assert.equal(resolveDesignSlotSrc("brand-kit.png", fakeStatic), "/design/brand-kit.png");
  assert.equal(
    resolveDesignSlotSrc("blob:http://localhost:3000/abc", fakeStatic),
    "blob:http://localhost:3000/abc"
  );
  assert.equal(
    resolveDesignSlotSrc("data:image/png;base64,AAA", fakeStatic),
    "data:image/png;base64,AAA"
  );
});
