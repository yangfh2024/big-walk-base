import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homepageSource = await readFile(
  new URL("../app/page.tsx", import.meta.url),
  "utf8",
);
const playerSource = await readFile(
  new URL("../components/official-gameplay-video.tsx", import.meta.url),
  "utf8",
);

test("homepage uses the official privacy-enhanced gameplay video", () => {
  assert.match(homepageSource, /G0ez7AP4-GM/);
  assert.match(homepageSource, /https:\/\/youtu\.be\/G0ez7AP4-GM/);
  assert.match(playerSource, /https:\/\/www\.youtube-nocookie\.com\/embed\//);
  assert.match(playerSource, /autoplay=1&rel=0/);
  assert.match(playerSource, /Play the official Big Walk gameplay overview/);
  assert.match(playerSource, /allowFullScreen/);
});

test("official gameplay section sits before the answer centers", () => {
  const signalBandIndex = homepageSource.indexOf('className="signal-band"');
  const videoIndex = homepageSource.indexOf("<OfficialGameplayVideo");
  const answerCenterIndex = homepageSource.indexOf("Find your answer");

  assert.ok(signalBandIndex >= 0, "signal band must exist");
  assert.ok(videoIndex > signalBandIndex, "video must follow the signal band");
  assert.ok(answerCenterIndex > videoIndex, "video must precede the answer centers");
});
