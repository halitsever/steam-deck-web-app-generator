import assert from "node:assert/strict";
import { test } from "node:test";
import { accountId, appId, copyCommand, screenshotFolder } from "../utils/screenshot-path.ts";

test("reads the account folder from links and IDs", () => {
  assert.equal(accountId("https://steamcommunity.com/profiles/76561197960287930/"), "22202");
  assert.equal(accountId("76561197960287930"), "22202");
  assert.equal(accountId("[U:1:22202]"), "22202");
  assert.equal(accountId("22202"), "22202");
  assert.equal(accountId("https://steamcommunity.com/id/someone"), null);
  assert.equal(accountId(""), null);
});

test("reads the app ID from a store link", () => {
  assert.equal(appId("https://store.steampowered.com/app/620/Portal_2/"), "620");
  assert.equal(appId("620"), "620");
  assert.equal(appId("Portal 2"), null);
});

test("builds the folder for each system", () => {
  assert.equal(screenshotFolder("deck", "22202", "620"), "~/.local/share/Steam/userdata/22202/760/remote/620/screenshots");
  assert.equal(screenshotFolder("deck", null, null), "~/.local/share/Steam/userdata/*/760/remote");
  assert.equal(screenshotFolder("windows", "22202", "620"), "C:\\Program Files (x86)\\Steam\\userdata\\22202\\760\\remote\\620\\screenshots");
});

test("never copies thumbnails", () => {
  assert.match(copyCommand("deck", null, null), /-not -path '\*\/thumbnails\/\*'/);
});
