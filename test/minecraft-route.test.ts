import assert from "node:assert/strict";
import { test } from "node:test";
import { minecraftRoute, type Copy, type Friends } from "../utils/minecraft-route.ts";

const names = (friends: Friends) => (["pc", "android", "none"] as Copy[]).map((c) => minecraftRoute(c, friends).name);

test("sends players to an edition their friends can join", () => {
  assert.ok(names("java").every((n) => n.startsWith("Java")));
  assert.ok(names("bedrock").every((n) => n.startsWith("Bedrock")));
});

test("uses the copy a player already owns", () => {
  assert.match(minecraftRoute("android", "alone").name, /Bedrock Launcher/);
  assert.match(minecraftRoute("pc", "alone").name, /Prism/);
  assert.match(minecraftRoute("pc", "bedrock").name, /BedrockOnLinux/);
});

test("asks for a purchase only when it is needed", () => {
  const buys = (c: Copy, f: Friends) => minecraftRoute(c, f).steps[0]!.startsWith("Buy");
  assert.deepEqual([buys("none", "java"), buys("none", "bedrock"), buys("none", "alone"), buys("android", "java")], [true, true, true, true]);
  assert.deepEqual([buys("pc", "java"), buys("pc", "bedrock"), buys("android", "bedrock"), buys("android", "alone")], [false, false, false, false]);
});
