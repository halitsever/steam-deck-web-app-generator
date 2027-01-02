export interface Guide {
  path: string;
  title: string;
  summary: string;
}

/** Feeds the guides index, the home page links and the footer of each guide. */
export const guides: Guide[] = [
  {
    path: "/guides/steam-shortcut-generator",
    title: "Steam shortcut generator",
    summary: "Turn Steam store links into desktop shortcuts for Windows, Steam Deck, Linux, Mac, ES-DE and Cocoon.",
  },
  {
    path: "/guides/steam-deck-youtube",
    title: "Watch YouTube on Steam Deck in Game Mode",
    summary: "Add youtube.com as a full-screen Chrome shortcut or use the VacuumTube TV app, and stop videos from glitching.",
  },
  {
    path: "/guides/steam-deck-netflix",
    title: "Watch Netflix on Steam Deck in Game Mode",
    summary: "Add Netflix to Game Mode, control it with the buttons and fix error M7701-1003.",
  },
  {
    path: "/guides/steam-deck-xbox-cloud-gaming",
    title: "Xbox Cloud Gaming and Game Pass on Steam Deck",
    summary: "Stream Game Pass in Edge step by step, see the cloud hours in each plan, or install PC Game Pass games on the Deck.",
  },
  {
    path: "/guides/steam-deck-geforce-now",
    title: "GeForce NOW on Steam Deck",
    summary: "Install NVIDIA's app, work out how much data it uses and fix common problems.",
  },
  {
    path: "/guides/steam-deck-amazon-luna",
    title: "Amazon Luna on Steam Deck",
    summary: "Add luna.amazon.com to Game Mode as a Chrome shortcut, and what Amazon supports for browsers, countries and controllers.",
  },
  {
    path: "/guides/steam-deck-web-browser",
    title: "Use a web browser in Steam Deck Game Mode",
    summary: "Add Chrome itself for general browsing, or a single site as its own launcher.",
  },
  {
    path: "/guides/add-non-steam-game",
    title: "Add non-Steam games to Steam and Steam Deck",
    summary: "Valve's steps for any PC and Steam Deck, plus fixes for missing games, Windows .exe files with Proton, and Epic or GOG games.",
  },
  {
    path: "/guides/non-steam-game-features",
    title: "What works with non-Steam games in Steam",
    summary: "Hours, achievements, the overlay, Remote Play Together, cloud saves and icons: what a non-Steam game gets and what it does not.",
  },
  {
    path: "/guides/steam-deck-moonlight",
    title: "Moonlight on Steam Deck",
    summary: "Stream games from your PC with Sunshine: setup, the best settings for LCD and OLED, and fixes for a black screen or double input.",
  },
  {
    path: "/guides/decky-sunshine",
    title: "Decky Sunshine plugin",
    summary: "Stream the Deck's own screen to a TV, phone or PC, with the plugin version that works and fixes for a black screen or failed pairing.",
  },
  {
    path: "/guides/steam-deck-chiaki",
    title: "Chiaki on Steam Deck",
    summary: "PS5 and PS4 Remote Play with chiaki-ng, formerly chiaki4deck: install, best settings, controls and fixes for sound and lag.",
  },
  {
    path: "/guides/install-chrome-steam-deck",
    title: "Install Chrome on Steam Deck",
    summary: "Add Chrome from the Non-Steam tab or from Discover, then give single sites their own shortcuts.",
  },
  {
    path: "/guides/steam-deck-tv",
    title: "Connect a Steam Deck to a TV",
    summary: "With a dock, a USB-C to HDMI cable or Steam Link, plus fixes for no signal, a cut-off picture, blurry games and missing sound.",
  },
  {
    path: "/guides/steam-deck-controller",
    title: "Connect a controller to Steam Deck",
    summary: "Pairing steps for PS5, PS4, Xbox, Switch Pro and Steam Controller, and what to do when one will not connect.",
  },
  {
    path: "/guides/steam-deck-keyboard",
    title: "Open the keyboard on Steam Deck",
    summary: "STEAM + X in both modes, what to do when it does not show up on the desktop, and pairing a Bluetooth keyboard.",
  },
  {
    path: "/guides/steam-deck-desktop-mode",
    title: "Steam Deck Desktop Mode",
    summary: "Switch to the desktop and back, fix a Deck that is stuck there, the controls, and installing apps with Discover.",
  },
  {
    path: "/guides/steam-deck-factory-reset",
    title: "Factory reset a Steam Deck",
    summary: "From Settings or the boot menu, with a chooser for the mildest reset, what gets deleted, what to back up, and what to do before you sell.",
  },
  {
    path: "/guides/steam-deck-sd-card",
    title: "Steam Deck SD card",
    summary: "Which microSD card to buy, a calculator for how many games fit, formatting, moving games, and fixes when the card is not recognized.",
  },
  {
    path: "/guides/steam-deck-screenshot",
    title: "Take a screenshot on Steam Deck",
    summary: "STEAM + R1, Spectacle on the desktop, a finder for the screenshots folder, copying them all, and fixes when nothing is saved.",
  },
  {
    path: "/guides/steam-deck-discord",
    title: "Discord on Steam Deck",
    summary: "The Discord app from Discover, discord.com in Chrome or the Steamcord plugin, plus fixes for sound, mic and streaming.",
  },
  {
    path: "/guides/steam-deck-spotify",
    title: "Spotify on Steam Deck",
    summary: "Your phone over Bluetooth, the Spotify app, the web player or a Decky plugin, and a fix for no sound.",
  },
  {
    path: "/guides/steam-deck-sudo-password",
    title: "Steam Deck sudo password",
    summary: "Why there is no default password, how to set one with passwd, how to check for one, and how to reset a forgotten one without losing data.",
  },
  {
    path: "/guides/steam-deck-terminal",
    title: "Open the terminal on Steam Deck",
    summary: "Find Konsole in Desktop Mode, type with STEAM + X, and run a downloaded .sh file.",
  },
  {
    path: "/guides/minecraft-steam-deck",
    title: "Minecraft on Steam Deck",
    summary: "Java with Prism Launcher or Bedrock with a community launcher, picked by the copy you own, plus controls, modpacks and fixes.",
  },
  {
    path: "/guides/decky-loader",
    title: "Decky Loader on Steam Deck",
    summary: "Install, update and uninstall it, get it back when it is not showing up, and pick from 33 popular plugins.",
  },
  {
    path: "/guides/steam-deck-lossless-scaling",
    title: "Lossless Scaling on Steam Deck",
    summary: "Install the new Decky plugin, find the multiplier and FPS cap for your screen, and fix games that stopped starting.",
  },
  {
    path: "/guides/steamgriddb-steam-deck",
    title: "SteamGridDB artwork on Steam Deck",
    summary: "Covers and logos for non-Steam shortcuts with SGDBoop or the Decky Loader plugin, fixes for SGDBoop, the API key, and a maker for your own cover in the right size.",
  },
  {
    path: "/guides/steam-deck-not-turning-on",
    title: "Steam Deck not turning on or stuck on the logo",
    summary: "Pick what you see and get the steps for LCD or OLED: force restart, previous SteamOS version, BIOS reset and USB repair.",
  },
];
