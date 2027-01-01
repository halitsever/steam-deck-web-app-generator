export type Platform = "windows" | "linux" | "mac" | "esde" | "cocoon";

export interface Game {
  id: string;
  name: string;
}

export interface ShortcutFile {
  name: string;
  content: string;
}

const clean = (text: string) =>
  text
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const decode = (slug: string) => {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
};

/** Steam IDs are 64-bit at most: 20 digits also covers the long IDs of non-Steam games. */
const validId = (digits: string) => {
  const id = digits.replace(/^0+/, "");
  return id && id.length <= 20 && BigInt(id) < 2n ** 64n ? id : "";
};

/** Reads one line: a store, SteamDB or steam:// link, an app ID, or "app ID, name". */
export function readLine(line: string): Game | null {
  const text = clean(line);
  const link = text.match(/^(?:https?:\/\/)?(?:[\w-]+\.)*(?:steampowered\.com|steamcommunity\.com|steamdb\.info)\/(?:agecheck\/)?app\/(\d+)(?:\/([^/?#\s,]*))?[^\s,]*(?:\s*,\s*(.+))?$/i);
  const protocol = text.match(/^steam:\/\/(?:rungameid|run|store|install|launch)\/(\d+)[^\s,]*(?:\s*,\s*(.+))?$/i);
  const plain = text.match(/^(\d+)(?:\s*,\s*(.+))?$/);
  const id = validId((link ?? protocol ?? plain)?.[1] ?? "");
  if (!id) return null;
  // SteamDB puts page names such as "charts" where the store has the game's name.
  const slug = link && /steampowered\.com/i.test(text) ? clean(decode(link[2] ?? "").replace(/_+/g, " ")) : "";
  return { id, name: (link ? link[3] : (protocol ?? plain)![2]) ?? slug };
}

export function readGames(text: string): { games: Game[]; bad: string[] } {
  const games: Game[] = [];
  const bad: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const game = readLine(line);
    if (!game) bad.push(clean(line));
    else if (!games.some((g) => g.id === game.id)) games.push(game);
  }
  return { games, bad };
}

const label = (game: Game) => game.name || `Steam game ${game.id}`;

/** Windows has the strictest file names, so every platform gets names that work there. */
export function safeName(name: string) {
  const base = [...clean(name.replace(/[<>:"/\\|?*]/g, " "))]
    .slice(0, 100)
    .join("")
    .replace(/[. ]+$/, "")
    .replace(/^\.+/, "");
  if (!base) return "Steam game";
  return /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(base) ? `_${base}` : base;
}

export const extensions: Record<Platform, string> = { windows: "url", linux: "desktop", mac: "webloc", esde: "steam", cocoon: "steamappid" };

export function shortcut(game: Game, platform: Platform): ShortcutFile {
  const url = `steam://rungameid/${game.id}`;
  const content = {
    windows: `[InternetShortcut]\r\nURL=${url}\r\n`,
    linux: `[Desktop Entry]\nType=Application\nName=${label(game).replace(/\\/g, "\\\\")}\nComment=Play this game on Steam\nExec=steam ${url}\nIcon=steam_icon_${game.id}\nTerminal=false\nCategories=Game;\n`,
    mac: `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n<dict>\n\t<key>URL</key>\n\t<string>${url}</string>\n</dict>\n</plist>\n`,
    esde: game.id,
    // The first line is part of the template the Android tools write.
    cocoon: `# Daijishou Player Template\n[steamappid] ${game.id}`,
  }[platform];
  return { name: `${safeName(label(game))}.${extensions[platform]}`, content };
}

export function shortcuts(games: Game[], platform: Platform): ShortcutFile[] {
  const used = new Set<string>();
  return games.map((game) => {
    const file = shortcut(game, platform);
    // Two games can share a name; the ID keeps one from overwriting the other.
    if (used.has(file.name.toLowerCase())) file.name = `${safeName(label(game))} (${game.id}).${extensions[platform]}`;
    used.add(file.name.toLowerCase());
    return file;
  });
}

function crc32(bytes: Uint8Array) {
  let crc = ~0;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return ~crc >>> 0;
}

/** A ZIP without compression. Files are marked executable, because KDE asks before it starts other launchers. */
export function zip(files: ShortcutFile[], now = new Date()): Uint8Array<ArrayBuffer> {
  const encoder = new TextEncoder();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  const record = (size: number, fields: [at: number, bytes: 2 | 4, value: number][]) => {
    const view = new DataView(new ArrayBuffer(size));
    for (const [at, bytes, value] of fields) bytes === 2 ? view.setUint16(at, value, true) : view.setUint32(at, value, true);
    return new Uint8Array(view.buffer);
  };
  for (const file of files) {
    const name = encoder.encode(file.name);
    const data = encoder.encode(file.content);
    const crc = crc32(data);
    const head = record(30, [[0, 4, 0x04034b50], [4, 2, 20], [6, 2, 0x0800], [10, 2, time], [12, 2, date], [14, 4, crc], [18, 4, data.length], [22, 4, data.length], [26, 2, name.length]]); // prettier-ignore
    parts.push(head, name, data);
    central.push(record(46, [[0, 4, 0x02014b50], [4, 2, 0x0314], [6, 2, 20], [8, 2, 0x0800], [12, 2, time], [14, 2, date], [16, 4, crc], [20, 4, data.length], [24, 4, data.length], [28, 2, name.length], [38, 4, 0o100755 * 0x10000], [42, 4, offset]]), name); // prettier-ignore
    offset += head.length + name.length + data.length;
  }
  const size = central.reduce((sum, part) => sum + part.length, 0);
  const end = record(22, [[0, 4, 0x06054b50], [8, 2, files.length], [10, 2, files.length], [12, 4, size], [16, 4, offset]]); // prettier-ignore
  const out = new Uint8Array(offset + size + end.length);
  let at = 0;
  for (const part of [...parts, ...central, end]) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}
