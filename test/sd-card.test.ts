import assert from "node:assert/strict";
import { test } from "node:test";
import { cardName, copyTime, smallestCard, usableGb } from "../utils/sd-card.ts";

test("matches the space measured on formatted images", () => {
  // Free GB after mkfs.ext4 -m 0 -O casefold on empty images of each size.
  for (const [size, free] of [
    [128, 125],
    [256, 250],
    [512, 502],
    [1000, 983],
    [1500, 1475],
    [2000, 1967],
  ])
    assert.ok(Math.abs(usableGb(size!) - free!) <= 1, `${size}`);
});

test("picks the smallest card that fits", () => {
  assert.equal(smallestCard(0), 128);
  assert.equal(smallestCard(126), 256);
  assert.equal(smallestCard(505), 1000);
  assert.equal(smallestCard(2500), null);
});

test("names cards and copy times", () => {
  assert.equal(cardName(512), "512 GB");
  assert.equal(cardName(1500), "1.5 TB");
  assert.equal(copyTime(150), "25 minutes");
  assert.equal(copyTime(5), "1 minute");
  assert.equal(copyTime(372), "1 hour");
  assert.equal(copyTime(1000), "2.5 hours");
});
