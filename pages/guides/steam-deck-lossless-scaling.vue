<script setup lang="ts">
const APP = "https://store.steampowered.com/app/993090/Lossless_Scaling/";
const PLUGIN = "https://github.com/xXJSONDeruloXx/decky-lsfg-vk";
const RELEASES = "https://github.com/xXJSONDeruloXx/decky-lsfg-vk/releases";
const REWRITE = "https://github.com/xXJSONDeruloXx/decky-lsfg-vk/releases/tag/v0.14.0";
const SUPPORT_21 = "https://github.com/xXJSONDeruloXx/decky-lsfg-vk/pull/317";
const OLD_ENGINE = "https://github.com/xXJSONDeruloXx/decky-lsfg-vk/issues/242";
const NON_STEAM = "https://github.com/xXJSONDeruloXx/decky-lsfg-vk/issues/278";
const LSFG = "https://lsfg-vk.dev/docs/installation/";
const PACING = "https://lsfg-vk.dev/docs/configuration/pacing-modes/";
const TROUBLE = "https://lsfg-vk.dev/docs/troubleshooting/basic-troubleshooting-steps/";
const LSFG4 = "https://lsfg-vk.dev/blog/lsfg-4-hdr-and-matrix/";
const ANNOUNCE = "https://store.steampowered.com/news/app/993090";

const faq = [
  {
    q: "Does Lossless Scaling work on Steam Deck?",
    a: "The frame generation part does. The app itself is made for Windows, and a free project called lsfg-vk brings its frame generation to Linux. The scaling modes are not part of it, but SteamOS has its own, such as FSR, in the Quick Access menu.",
  },
  {
    q: "Do I have to buy Lossless Scaling?",
    a: "Yes. The plugin is free, but it uses files from the paid app. It costs $6.99 on Steam in the US, and it was on sale for $5.94 on January 2, 2027.",
  },
  {
    q: "Is Lossless Scaling worth it on Steam Deck?",
    a: "It can be for a game that holds 30 FPS on the LCD model or 45 on the OLED, above all a slow one you play alone. It does not rescue a game that runs at 20, and it does not make the controls react faster.",
  },
  {
    q: "Do I still need to paste ~/lsfg %command% into the launch options?",
    a: "Not with version 0.14 or newer of the plugin. You enable a game in the plugin and it edits the launch options for you. Guides that ask you to paste the line describe the version from 2025.",
  },
  {
    q: "Can I get banned for using it online?",
    a: "The store page says players have found it safe with anti-cheat systems, but that this cannot be guaranteed. That was written for the Windows app. On the Deck it loads into the game itself, so keep it to games you play alone.",
  },
];

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }),
    },
  ],
});
</script>

<template>
  <GuidePage
    seo-title="Lossless Scaling on Steam Deck: Setup and Best Settings"
    description="Set up Lossless Scaling on Steam Deck with the new Decky plugin, find the multiplier and FPS cap for your screen, and fix games that won't start."
    heading="How to use Lossless Scaling on Steam Deck"
    eyebrow="FRAME GENERATION"
    published="2027-01-02"
  >
    <p class="guide-lead">
      Lossless Scaling draws extra frames between the real ones, so a game at 30 FPS looks like 60. On the Deck you need the <a :href="APP" target="_blank" rel="noreferrer">paid app from Steam</a>,
      <NuxtLink to="/guides/decky-loader">Decky Loader</NuxtLink> and a free plugin called Decky LSFG-VK.
    </p>
    <p>
      <strong>Most guides and videos are out of date.</strong> The plugin was <a :href="REWRITE" target="_blank" rel="noreferrer">rewritten in September 2026</a>. It now needs a special branch of the app, and you no
      longer paste launch options.
    </p>

    <h2>How to install it</h2>
    <ol class="guide-steps">
      <li>Buy and install <strong>Lossless Scaling</strong> from Steam. You never have to start it.</li>
      <li>In its <strong>Properties</strong>, open <strong>Game Versions &amp; Betas</strong> and choose <strong>lsfg-vk</strong>. Wait for the download.</li>
      <li>In <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode</NuxtLink>, download <strong>Decky.LSFG-VK.zip</strong> from <a :href="RELEASES" target="_blank" rel="noreferrer">the plugin's releases</a>.</li>
      <li>Back in Game Mode, press <strong>…</strong>, open the plug icon, then the gear. Turn on <strong>Developer Mode</strong>.</li>
      <li>Open <strong>Developer</strong>, choose <strong>Install Plugin from Zip</strong> and pick the file.</li>
      <li>Open the plugin and press <strong>Install LSFG-VK</strong>.</li>
      <li>Find your game in the list, press <strong>Enable for next launch</strong> and start it.</li>
    </ol>
    <p>
      <strong>Why not from the Decky store?</strong> On January 2, 2027 the store still had version 0.12.2 from November 2025, which is built on the old engine. The zip was at 0.15.0. Zip files skip the store's review,
      so take this one only from the maker's page.
    </p>

    <h2>Best settings for your game</h2>
    <p>
      The real frames times the multiplier should match your screen exactly, because the tool <a :href="PACING" target="_blank" rel="noreferrer">paces frames with Vsync only</a>. Set your screen and the FPS your game
      holds.
    </p>
    <GuideFrameGenPlan />
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Setting</th>
          <th scope="col">What to do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Base FPS Cap</th>
          <td>Holds the game at a steady number of real frames. You find it under <strong>Workarounds</strong>. It works for games that run through DXVK. Restart the game after a change</td>
        </tr>
        <tr>
          <th scope="row">FPS multiplier</th>
          <td>Start with 2x. Each step adds more drawn frames and more visible errors around moving things</td>
        </tr>
        <tr>
          <th scope="row">Flow Scale</th>
          <td>Lower is lighter for the GPU and less exact. Lower it only when the game can't hold the cap</td>
        </tr>
        <tr>
          <th scope="row">Performance Mode</th>
          <td>A lighter model with a small loss in quality. The maker of the plugin recommends it for most games</td>
        </tr>
        <tr>
          <th scope="row">FP16 Acceleration</th>
          <td>Leave it on. The Deck has an AMD chip, and AMD chips gain the most from it</td>
        </tr>
      </tbody>
    </table>
    <p>
      Turn off the frame limit in the Deck's own <strong>Performance</strong> menu for that game, or it may count the drawn frames too. Use the cap in the plugin instead. Turn off the game's own frame generation as well.
    </p>

    <h2>When it doesn't work</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What you see</th>
          <th scope="col">What to try</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">"Setup incomplete"</th>
          <td>The app is on the wrong branch. Choose <strong>lsfg-vk</strong> under Game Versions &amp; Betas</td>
        </tr>
        <tr>
          <th scope="row">Games stopped starting, or "Shader not found"</th>
          <td>
            An old plugin with a newer app can do this. Uninstall LSFG-VK in the plugin, remove the plugin, and install the zip. That
            <a :href="SUPPORT_21" target="_blank" rel="noreferrer">helped one user</a>. The error itself is <a :href="OLD_ENGINE" target="_blank" rel="noreferrer">reported here</a>
          </td>
        </tr>
        <tr>
          <th scope="row">It runs, but looks the same</th>
          <td>Turn on <strong>Disable Gamescope WSI</strong> under Workarounds and restart the game. Then switch the game's Vsync, and turn off its upscaling and other overlays</td>
        </tr>
        <tr>
          <th scope="row">Nothing happens in an old game</th>
          <td>It needs Vulkan, which Proton uses for most Windows games. For OpenGL games, try <strong>Force Zink for OpenGL Games</strong></td>
        </tr>
        <tr>
          <th scope="row">Non-Steam games and emulators</th>
          <td>They have their own tab. Some users <a :href="NON_STEAM" target="_blank" rel="noreferrer">report no effect</a> since the rewrite, and the report is still open</td>
        </tr>
        <tr>
          <th scope="row">Reshade is active</th>
          <td>Turn on <strong>Disable vkBasalt</strong>. The two can get in each other's way</td>
        </tr>
      </tbody>
    </table>
    <p>More steps are in <a :href="TROUBLE" target="_blank" rel="noreferrer">lsfg-vk's own list</a>.</p>

    <h2>LSFG 4 on the Deck: not in the plugin yet</h2>
    <p>
      Lossless Scaling got a <a :href="ANNOUNCE" target="_blank" rel="noreferrer">new model, LSFG 4</a>, on December 18, 2026. lsfg-vk added it in version 2.1 three days later. The plugin's newest release, 0.15.0, is
      older than both and still uses LSFG 3.1. Support was <a :href="SUPPORT_21" target="_blank" rel="noreferrer">added to its code</a> on December 30, so a release may follow soon.
    </p>
    <p>
      You may not miss much at 2x. LSFG 4 looks better, but its maker says the first extra frame costs the GPU about 60% more on average. The author of lsfg-vk also
      <a :href="LSFG4" target="_blank" rel="noreferrer">measured 3.1 as faster at 2x</a>, and 4 as faster at 4x. That was not on a Deck.
    </p>

    <h2>Lossless Scaling or Decky-Framegen?</h2>
    <p>
      Decky-Framegen is another plugin in the Decky store. It is free and installs OptiScaler, which works inside the game and only in a range of DirectX 12 games. Lossless Scaling looks at the finished picture, so it
      works in far more games, but it can smear text and menus. If a game has FSR frame generation in its own settings, try that first. Use one of them at a time.
    </p>

    <h2>Without Decky</h2>
    <p>
      You can install lsfg-vk by hand in Desktop Mode: unpack a build into <code>~/.local</code> and make a profile in its own window. SteamOS already has what that window needs. The steps are in
      <a :href="LSFG" target="_blank" rel="noreferrer">the project's install guide</a>. You lose the switches in Game Mode, which is why its author points Deck owners to the plugin.
    </p>

    <h2>How to remove it</h2>
    <p>
      First press <strong>Uninstall LSFG-VK</strong> in the plugin's settings. That takes its changes out of your launch options. Then remove the plugin in Decky. In the other order, games may keep a launch option that
      points to a file that is gone.
    </p>
    <p>
      Sources: the <a :href="PLUGIN" target="_blank" rel="noreferrer">plugin's readme</a>, release notes and code, the lsfg-vk documentation and the Steam store, read on January 2, 2027. The button names come from the
      code of version 0.15.0. I have not run it on a Deck.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
