import assert from "node:assert/strict";
import { test } from "node:test";
import { GOALS, PLUGINS, day, installs, isRecent, pickPlugins } from "../utils/decky-plugins.ts";

test("every goal has plugins, sorted by installs", () => {
  for (const { id } of GOALS) {
    const list = pickPlugins(id, false);
    assert.ok(list.length >= 2, id);
    assert.deepEqual(
      list.map((p) => p.installs),
      list.map((p) => p.installs).sort((a, b) => b - a),
    );
  }
  assert.equal(new Set(PLUGINS.map((p) => p.name)).size, PLUGINS.length);
});

test("knows which plugins were updated after the Steam change", () => {
  assert.deepEqual(
    PLUGINS.filter(isRecent).map((p) => p.name),
    ["SteamGridDB", "TabMaster", "MagicPods"],
  );
  assert.deepEqual(pickPlugins("emulation", true), []);
});

test("writes numbers and dates for people", () => {
  assert.equal(installs(1800157), "1.8 million");
  assert.equal(installs(925916), "926,000");
  assert.equal(day("2026-12-19"), "Dec 19, 2026");
});
