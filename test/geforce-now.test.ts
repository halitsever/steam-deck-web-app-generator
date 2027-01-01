import assert from "node:assert/strict";
import { test } from "node:test";
import { SCREENS, gbPerHour, pickStream } from "../utils/geforce-now.ts";

const screen = (id: string) => SCREENS.find((s) => s.id === id)!;

test("turns Mbps into GB per hour", () => {
  assert.equal(gbPerHour(15), 6.75);
  assert.equal(gbPerHour(25), 11.25);
  assert.equal(gbPerHour(35), 15.75);
});

test("steps down when the connection is too slow", () => {
  assert.equal(pickStream(screen("monitor"), 50)!.stream, "1440p at 120 FPS");
  assert.equal(pickStream(screen("monitor"), 30)!.stream, "1080p at 60 FPS");
  assert.equal(pickStream(screen("oled"), 30)!.stream, "HD at 60 FPS");
  assert.equal(pickStream(screen("oled"), 35)!.ultimate, true);
  assert.equal(pickStream(screen("tv"), 20)!.stream, "HD at 60 FPS");
  assert.equal(pickStream(screen("lcd"), 14), null);
});
