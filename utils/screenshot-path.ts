export type ScreenshotSystem = "deck" | "windows" | "mac";

/** SteamID64 of account number 0; the folder in userdata is the difference. */
const BASE = 76561197960265728n;

/** Folder number in userdata from a profile link, a SteamID64, [U:1:n] or the number itself. Null when it cannot be read. */
export function accountId(input: string): string | null {
  const text = input.trim();
  const long = text.match(/(?:^|\/profiles\/)(7656119\d{10})(?:\D|$)/);
  if (long) return String(BigInt(long[1]!) - BASE);
  return text.match(/^\[?U:1:(\d{1,10})\]?$/i)?.[1] ?? text.match(/^\d{1,10}$/)?.[0] ?? null;
}

/** App ID from a store or community link, or the number itself. Non-Steam games have long numbers. */
export function appId(input: string): string | null {
  const text = input.trim();
  return text.match(/\/app\/(\d+)/)?.[1] ?? text.match(/^\d{1,20}$/)?.[0] ?? null;
}

export function screenshotFolder(system: ScreenshotSystem, account: string | null, app: string | null): string {
  const parts = [account ?? "*", "760", "remote", ...(app ? [app, "screenshots"] : [])];
  if (system === "windows") return ["C:\\Program Files (x86)\\Steam\\userdata", ...parts].join("\\");
  const root = system === "mac" ? "~/Library/Application\\ Support/Steam/userdata" : "~/.local/share/Steam/userdata";
  return [root, ...parts].join("/");
}

/** Copies the full-size pictures into one folder and leaves the originals and thumbnails alone. */
export function copyCommand(system: Exclude<ScreenshotSystem, "windows">, account: string | null, app: string | null): string {
  return `mkdir -p ~/Pictures/Steam && find ${screenshotFolder(system, account, app)} -type f -path '*/screenshots/*' -not -path '*/thumbnails/*' -exec cp {} ~/Pictures/Steam/ \\;`;
}
