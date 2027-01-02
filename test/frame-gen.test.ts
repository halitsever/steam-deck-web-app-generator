import assert from "node:assert/strict";
import test from "node:test";
import { frameGenAdvice, frameGenPlans, pickFrameGen } from "../utils/frame-gen.ts";

test("every plan fills the screen exactly", () => {
  for (const hz of [60, 90, 120]) for (const p of frameGenPlans(hz)) assert.equal(p.cap * p.multiplier, hz);
  assert.deepEqual(
    frameGenPlans(90).map((p) => p.multiplier),
    [2, 3],
  );
});

test("picks the most real frames the game can hold", () => {
  assert.deepEqual(pickFrameGen(60, 35), { multiplier: 2, cap: 30, refresh: 60 });
  assert.deepEqual(pickFrameGen(90, 40), { multiplier: 3, cap: 30, refresh: 90 });
  assert.equal(pickFrameGen(90, 29), null);
});

test("says when frame generation is the wrong answer", () => {
  assert.equal(frameGenAdvice(60, 60), "unneeded");
  assert.equal(frameGenAdvice(60, 50), "trade");
  assert.equal(frameGenAdvice(60, 30), "good");
  assert.equal(frameGenAdvice(60, 22), "slow");
  assert.equal(frameGenAdvice(60, 15), "too-slow");
});
