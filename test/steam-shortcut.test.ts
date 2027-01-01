import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { readGames, readLine, safeName, shortcut, shortcuts, zip } from "../utils/steam-shortcut.ts";

test("reads links, IDs and names", () => {
  for (const [line, id, name] of [
    ["https://store.steampowered.com/app/620/Portal_2/?snr=1_7_15", "620", "Portal 2"],
    ["store.steampowered.com/app/1091500/Cyberpunk_2077/", "1091500", "Cyberpunk 2077"],
    ["https://store.steampowered.com/app/620", "620", ""],
    ["https://store.steampowered.com/agecheck/app/271590/", "271590", ""],
    ["https://steamdb.info/app/620/charts/", "620", ""],
    ["https://store.steampowered.com/app/620/Portal_2/, My Portal", "620", "My Portal"],
    ["steam://rungameid/620", "620", ""],
    ["620", "620", ""],
    ["251570, 7 Days to Die", "251570", "7 Days to Die"],
    ["13527384905523036160, My emulator", "13527384905523036160", "My emulator"],
  ]) {
    assert.deepEqual(readLine(line), { id, name }, line);
  }
});

test("does not guess an ID out of a game's name", () => {
  for (const line of ["7 Days to Die", "Portal 2", "0", "https://example.com/app/620/", "99999999999999999999", "https://store.steampowered.com/bundle/234/"]) assert.equal(readLine(line), null, line);
  assert.deepEqual(readGames("620\n\nPortal 2\n620, Again\n"), { games: [{ id: "620", name: "" }], bad: ["Portal 2"] });
});

test("makes names that work on Windows", () => {
  assert.equal(safeName('Half-Life 2: Episode One / "x"?'), "Half-Life 2 Episode One x");
  assert.equal(safeName("CON"), "_CON");
  assert.equal(safeName("F.E.A.R."), "F.E.A.R");
  assert.equal(safeName("???"), "Steam game");
  assert.deepEqual(
    shortcuts(
      [
        { id: "1", name: "Prey" },
        { id: "2", name: "prey" },
      ],
      "windows",
    ).map((f) => f.name),
    ["Prey.url", "prey (2).url"],
  );
});

test("writes one file per platform", () => {
  const game = { id: "620", name: "Portal 2" };
  assert.deepEqual(shortcut(game, "windows"), { name: "Portal 2.url", content: "[InternetShortcut]\r\nURL=steam://rungameid/620\r\n" });
  assert.match(shortcut(game, "linux").content, /^\[Desktop Entry\]\nType=Application\nName=Portal 2\n[^]*\nExec=steam steam:\/\/rungameid\/620\nIcon=steam_icon_620\n/);
  assert.match(shortcut(game, "mac").content, /<string>steam:\/\/rungameid\/620<\/string>/);
  assert.deepEqual(shortcut(game, "esde"), { name: "Portal 2.steam", content: "620" });
  assert.deepEqual(shortcut(game, "cocoon"), { name: "Portal 2.steamappid", content: "# Daijishou Player Template\n[steamappid] 620" });
});

test("packs a ZIP that unzip accepts", () => {
  const dir = mkdtempSync(join(tmpdir(), "steam-zip-"));
  try {
    const files = shortcuts(
      [
        { id: "620", name: "Portal 2" },
        { id: "2", name: "Pokémon ポータル" },
      ],
      "linux",
    );
    writeFileSync(join(dir, "a.zip"), zip(files));
    execFileSync("unzip", ["-q", "a.zip"], { cwd: dir });
    assert.equal(readFileSync(join(dir, "Portal 2.desktop"), "utf8"), files[0].content);
    assert.ok(statSync(join(dir, "Portal 2.desktop")).mode & 0o100);
  } finally {
    rmSync(dir, { recursive: true });
  }
});
