export type Goal = "look" | "library" | "speed" | "tools" | "stream" | "emulation";

export interface Plugin {
  name: string;
  goal: Goal;
  does: string;
  /** Installs counted by the Decky store. */
  installs: number;
  /** Last update in the store. */
  updated: string;
}

export const GOALS: { id: Goal; label: string }[] = [
  { id: "look", label: "Look and sound" },
  { id: "library", label: "Library and prices" },
  { id: "speed", label: "Speed and power" },
  { id: "tools", label: "Everyday tools" },
  { id: "stream", label: "Streaming and chat" },
  { id: "emulation", label: "Emulation" },
];

/** The Steam update of this day changed the interface and broke plugins until their authors updated them. */
export const STEAM_CHANGE = "2026-12-16";

/** From the Decky store at plugins.deckbrew.xyz, read on 2026-12-26. Sorted by installs. */
export const PLUGINS: Plugin[] = [
  { name: "SteamGridDB", goal: "look", does: "Changes covers, banners and logos in your library", installs: 1800157, updated: "2026-12-19" },
  { name: "CSS Loader", goal: "look", does: "Themes for the whole Steam interface", installs: 1718573, updated: "2026-10-19" },
  { name: "ProtonDB Badges", goal: "library", does: "Shows how well a game runs on Linux", installs: 1088723, updated: "2026-10-14" },
  { name: "Animation Changer", goal: "look", does: "Your own boot and sleep videos", installs: 925916, updated: "2025-02-10" },
  { name: "PowerTools", goal: "speed", does: "CPU, GPU and power settings", installs: 618182, updated: "2024-06-18" },
  { name: "EmuDecky", goal: "emulation", does: "EmuDeck hotkeys and settings in Game Mode", installs: 578378, updated: "2024-01-20" },
  { name: "Bluetooth", goal: "tools", does: "Connects paired devices from the Quick Access menu", installs: 540676, updated: "2026-10-23" },
  { name: "vibrantDeck", goal: "tools", does: "Screen colors and saturation", installs: 532839, updated: "2024-05-19" },
  { name: "Storage Cleaner", goal: "tools", does: "Finds and clears shader cache and leftover game data", installs: 474595, updated: "2024-10-22" },
  { name: "Audio Loader", goal: "look", does: "Menu sounds and background music", installs: 454392, updated: "2025-10-05" },
  { name: "Decky-Framegen", goal: "speed", does: "Upscaling and frame generation with OptiScaler", installs: 404319, updated: "2025-09-19" },
  { name: "Decky LSFG-VK", goal: "speed", does: "Lossless Scaling frame generation. You need to own Lossless Scaling", installs: 391496, updated: "2025-11-27" },
  { name: "Game Theme Music", goal: "look", does: "Plays a game's music on its page", installs: 390309, updated: "2025-10-28" },
  { name: "Junk-Store", goal: "library", does: "Adds games from other stores, such as Epic", installs: 383276, updated: "2026-01-19" },
  { name: "HLTB for Deck", goal: "library", does: "Shows how long a game takes", installs: 367395, updated: "2026-10-19" },
  { name: "TabMaster", goal: "library", does: "Adds, hides and sorts library tabs", installs: 316497, updated: "2026-12-18" },
  { name: "Wine Cellar", goal: "speed", does: "Installs other Proton versions, such as Proton GE", installs: 256286, updated: "2026-10-20" },
  { name: "AutoFlatpaks", goal: "tools", does: "Updates your desktop apps from Game Mode", installs: 229931, updated: "2025-06-29" },
  { name: "MagicPods", goal: "tools", does: "Battery and noise cancelling for AirPods, Beats and Galaxy Buds", installs: 222847, updated: "2026-12-18" },
  { name: "Web Browser", goal: "tools", does: "A browser with tabs in Game Mode", installs: 219148, updated: "2026-01-05" },
  { name: "Free Loader", goal: "library", does: "Tells you about free games", installs: 200201, updated: "2026-10-14" },
  { name: "DeckMTP", goal: "tools", does: "Copies files to a PC over USB", installs: 185414, updated: "2025-08-07" },
  { name: "IsThereAnyDeal for Deck", goal: "library", does: "Compares prices on store pages", installs: 179299, updated: "2025-12-27" },
  { name: "Fantastic", goal: "speed", does: "Fan control", installs: 178324, updated: "2024-03-17" },
  { name: "PlayCount", goal: "library", does: "How many people play a game right now", installs: 168517, updated: "2026-02-04" },
  { name: "PlayTime", goal: "library", does: "Tracks play time, also for non-Steam games", installs: 152231, updated: "2026-11-05" },
  { name: "Emuchievements", goal: "emulation", does: "RetroAchievements for emulated games", installs: 149371, updated: "2025-07-10" },
  { name: "Deck Settings", goal: "library", does: "Settings other players use for a game", installs: 138725, updated: "2025-12-10" },
  { name: "MoonDeck", goal: "stream", does: "Starts PC games over Moonlight from your library", installs: 130416, updated: "2026-10-20" },
  { name: "Discord Status", goal: "stream", does: "Shows your current game on Discord", installs: 117596, updated: "2025-12-20" },
  { name: "MangoPeel", goal: "speed", does: "Changes the performance overlay", installs: 94554, updated: "2025-11-13" },
  { name: "Decky Cloud Save", goal: "tools", does: "Cloud saves for games without them", installs: 70816, updated: "2024-09-12" },
  { name: "Decky Sunshine", goal: "stream", does: "Streams the Deck's screen to another device", installs: 40455, updated: "2025-11-27" },
];

export const isRecent = (p: Plugin) => p.updated >= STEAM_CHANGE;

export const pickPlugins = (goal: Goal, recentOnly: boolean) => PLUGINS.filter((p) => p.goal === goal && (!recentOnly || isRecent(p)));

export const installs = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} million` : `${Math.round(n / 1000)},000`);

export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
