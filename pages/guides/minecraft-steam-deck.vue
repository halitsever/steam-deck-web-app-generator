<script setup lang="ts">
const STORE = "https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc";
const PRISM = "https://prismlauncher.org/download/steam-deck/";
const CONTROLIFY = "https://modrinth.com/mod/controlify";
const PADS = "https://controlify.isxander.dev/users/controller-support/";
const ZIMA = "https://modrinth.com/modpack/zimas-vanillaplus";
const LEGACY = "https://modrinth.com/modpack/simply-legacy";
const ANDROID = "https://flathub.org/apps/io.mrarm.mcpelauncher";
const ANDROID_NOTES = "https://github.com/minecraft-linux/mcpelauncher-manifest/releases";
const WINDOWS = "https://github.com/Wyze3306/BedrockOnLinux";
const SIGNIN = "https://github.com/Wyze3306/BedrockOnLinux/issues/447";

const faq = [
  {
    q: "Can you play Minecraft on Steam Deck?",
    a: "Yes. Java Edition runs on it directly, because Mojang makes it for Linux. Bedrock Edition has no Linux version, but two community launchers can run it.",
  },
  {
    q: "Is Minecraft on Steam?",
    a: "The main game is not. You buy it on minecraft.net and add it to Steam as a non-Steam game. Minecraft Dungeons, Dungeons II and Legends are on Steam.",
  },
  {
    q: "Do I have to buy Minecraft again for Steam Deck?",
    a: "Not if you own it for PC. That purchase includes Java and Bedrock. A copy on Xbox, PlayStation, Switch or iPhone does not count. An Android copy works in one of the Bedrock launchers.",
  },
  {
    q: "Can Steam Deck play Minecraft with Xbox, PlayStation or Switch players?",
    a: "Only in Bedrock Edition. Java Edition can only join other Java players.",
  },
  {
    q: "Does Minecraft Java have controller support?",
    a: "Not by itself. The Controlify mod adds it, with support for the Steam Deck's back buttons and gyro.",
  },
  {
    q: "Can I play Minecraft on Steam Deck offline?",
    a: "Java yes, once you have signed in and started it online. The BedrockOnLinux launcher needs internet at every start.",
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
    seo-title="Minecraft on Steam Deck: Java and Bedrock Setup"
    description="Yes, you can play Minecraft on Steam Deck. Pick the copy you own and get the steps for Java or Bedrock, with controls, mods, modpacks and common fixes."
    heading="Minecraft on Steam Deck: how to play Java and Bedrock"
    eyebrow="MINECRAFT"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Yes, Minecraft works on Steam Deck. <strong>Java Edition</strong> is the easy one: install <strong>Prism Launcher</strong> from Discover and add a controller mod. <strong>Bedrock</strong> has no Linux version, but
      community launchers can run it. Two answers show you which way fits.
    </p>
    <GuideMinecraftRoute />

    <h2>Java or Bedrock on Steam Deck?</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col"></th>
          <th scope="col">Java</th>
          <th scope="col">Bedrock</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Runs on SteamOS</th>
          <td>Yes, made for Linux</td>
          <td>Only with a community launcher</td>
        </tr>
        <tr>
          <th scope="row">Play with</th>
          <td>Java players</td>
          <td>Console, phone and Windows players</td>
        </tr>
        <tr>
          <th scope="row">Controls</th>
          <td>With a mod</td>
          <td>Built in</td>
        </tr>
        <tr>
          <th scope="row">Mods</th>
          <td>The most</td>
          <td>Add-ons</td>
        </tr>
        <tr>
          <th scope="row">After an update</th>
          <td>Mods may need a few days</td>
          <td>Can stop working until the launcher is fixed</td>
        </tr>
      </tbody>
    </table>
    <p>The <a :href="STORE" target="_blank" rel="noreferrer">PC version</a> includes both, so you can start with Java and try Bedrock later. Worlds from one do not open in the other.</p>

    <h2 id="java">How to install Minecraft Java on Steam Deck</h2>
    <ol class="guide-steps">
      <li>Press <strong>STEAM</strong>, <strong>Power</strong>, <NuxtLink to="/guides/steam-deck-desktop-mode">Switch to Desktop</NuxtLink>.</li>
      <li>Open <strong>Discover</strong>, search for <a :href="PRISM" target="_blank" rel="noreferrer">Prism Launcher</a> and install it.</li>
      <li>Start it and follow the setup. Let it download Java for you. Under <strong>Accounts</strong>, sign in with the Microsoft account that owns Minecraft.</li>
      <li>Click <strong>Add Instance</strong>, pick a Minecraft version, choose <strong>Fabric</strong> as the mod loader and press <strong>OK</strong>.</li>
      <li>Select the instance, open <strong>Edit</strong>, <strong>Mods</strong>, <strong>Download mods</strong>. Add <strong>Controlify</strong>, <strong>Fabric API</strong> and <strong>Sodium</strong>.</li>
      <li>Start the game once here, so that everything is downloaded.</li>
      <li>In the Steam client, click <strong>Add a Game</strong>, <strong>Add a Non-Steam Game</strong> and tick Prism Launcher. Then return to Gaming Mode.</li>
    </ol>
    <p>
      <a :href="CONTROLIFY" target="_blank" rel="noreferrer">Controlify</a> makes the sticks and buttons work, and Sodium makes the game run faster. On December 26, 2026, all three mods were out for the newest version,
      26.4.1. If you add other mods, check their pages first. Many need some time after a Minecraft update, and an instance on an older version is fine.
    </p>
    <p>Mojang's own Minecraft Launcher is also in Discover. It works for the plain game, but adding mods takes more steps there.</p>

    <h3>Start Minecraft without the launcher window</h3>
    <p>
      In Prism, right-click the instance, choose <strong>Create Shortcut</strong> and save the file to your desktop. Then right-click that file and choose <strong>Add to Steam</strong>. Minecraft now has its own entry in
      your library and starts directly. For a cover, see <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB on Steam Deck</NuxtLink>.
    </p>

    <h3>Modpacks for Steam Deck</h3>
    <p>A modpack saves you from picking mods one by one. In Prism, choose <strong>Add Instance</strong>, then <strong>Modrinth</strong>, and search for the name.</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Modpack</th>
          <th scope="col">What you get</th>
          <th scope="col">Minecraft</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><a :href="ZIMA" target="_blank" rel="noreferrer">Zima's Vanilla+</a></th>
          <td>The normal game, faster, with a map. Has its own Deck setup guide</td>
          <td>26.2</td>
        </tr>
        <tr>
          <th scope="row"><a :href="LEGACY" target="_blank" rel="noreferrer">Simply Legacy</a></th>
          <td>Looks and plays like the old console version</td>
          <td>26.1.2 or 26.3</td>
        </tr>
      </tbody>
    </table>
    <p>Many packs with Steam Deck in the name have had no update since 2024 or 2025. Check the version before you start a world.</p>

    <h2 id="bedrock">How to play Minecraft Bedrock on Steam Deck</h2>
    <p>Neither launcher comes from Mojang or Microsoft, and both need a copy you have paid for. Which one you use depends on where you bought it.</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Launcher</th>
          <th scope="col">You need</th>
          <th scope="col">Good to know</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><a :href="WINDOWS" target="_blank" rel="noreferrer">BedrockOnLinux</a></th>
          <td>Minecraft for PC</td>
          <td>Runs the Windows version, with friends, servers and Realms. Needs internet at every start and about 8 GB</td>
        </tr>
        <tr>
          <th scope="row"><a :href="ANDROID" target="_blank" rel="noreferrer">Minecraft Bedrock Launcher</a></th>
          <td>Minecraft from Google Play</td>
          <td>Runs the Android version. It is in Discover. Joining friends over Xbox Live often fails</td>
        </tr>
      </tbody>
    </table>

    <h3>With the PC version: BedrockOnLinux</h3>
    <ol class="guide-steps">
      <li>In Desktop Mode, download the file ending in <code>x86_64.AppImage</code> from the project's latest release on GitHub.</li>
      <li>Right-click it, open <strong>Properties</strong>, <strong>Permissions</strong> and tick <strong>Is executable</strong>. Then double-click it.</li>
      <li>Sign in with the Microsoft account that owns Minecraft, pick a version and press <strong>PLAY</strong>. The first start downloads the game.</li>
      <li>When it runs, open the <strong>Shortcuts</strong> tab and add Minecraft to Steam.</li>
    </ol>
    <p>
      It is a young project with an update almost every week. One Steam Deck user could <a :href="SIGNIN" target="_blank" rel="noreferrer">not sign in with version 3.0.1</a>. Versions since then list sign-in fixes, so
      take the newest one.
    </p>

    <h3>With the Android version: Minecraft Bedrock Launcher</h3>
    <ol class="guide-steps">
      <li>In Desktop Mode, install <strong>Minecraft Bedrock Launcher</strong> from Discover.</li>
      <li>Sign in with the Google account that bought Minecraft.</li>
      <li>Pick the newest version the launcher offers, download it and start it.</li>
      <li>Add the launcher to Steam as a non-Steam game.</li>
    </ol>
    <p>
      Don't buy the Android version only for this. In October 2026 its developers <a :href="ANDROID_NOTES" target="_blank" rel="noreferrer">wrote</a> that newer versions may need the Microsoft Store license instead. The
      launcher still got support for 26.71 on December 23, but nobody promises the next one.
    </p>

    <h2>Best controls for Minecraft on Steam Deck</h2>
    <ul>
      <li>
        <strong>Java with Controlify:</strong> in Steam's controller settings for the shortcut, choose the template <strong>Gamepad With Joystick Trackpad</strong>. Set the right trackpad to <strong>As Mouse</strong> for
        menus. This is what the makers of Zima's Vanilla+ recommend.
      </li>
      <li><strong>Back buttons and gyro:</strong> <a :href="PADS" target="_blank" rel="noreferrer">Controlify supports them</a> on the Deck. You assign them in its settings inside the game.</li>
      <li><strong>Bedrock:</strong> choose the <strong>Gamepad</strong> template. The game knows controllers by itself.</li>
      <li><strong>Typing:</strong> press <strong>STEAM + X</strong> for the <NuxtLink to="/guides/steam-deck-keyboard">on-screen keyboard</NuxtLink>, for example for chat or a world name.</li>
    </ul>
    <p>If every press counts twice, Steam and the mod are both turning buttons into keys. Go back to a plain gamepad template.</p>

    <h2>Settings for smooth play and more battery</h2>
    <ul>
      <li>Start with a render distance of about 10 chunks and go up from there. It costs the most.</li>
      <li>Set a frame limit of 60, or 40 to save battery, in the <strong>…</strong> menu under Performance.</li>
      <li>Shaders look great and cost a lot. Try the plain game first, then add them.</li>
      <li>For big modpacks, give Minecraft more memory in Prism under <strong>Settings</strong>, <strong>Java</strong>. Stay at 8 GB or below, because the Deck's 16 GB are shared with the graphics.</li>
    </ul>

    <h2>Minecraft won't start on Steam Deck</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What happens</th>
          <th scope="col">What to do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Java closes with mods</th>
          <td>One mod is for another version, or misses Fabric API. Turn mods off one by one in Prism</td>
        </tr>
        <tr>
          <th scope="row">Prism says the Java version is wrong</th>
          <td>Minecraft 26.4.1 needs Java 25. In Prism's Java settings, turn on automatic Java download</td>
        </tr>
        <tr>
          <th scope="row">Bedrock closes with exit code 11</th>
          <td>Often the case right after a Minecraft update. Update the launcher in Discover, or pick an older version in it</td>
        </tr>
        <tr>
          <th scope="row">The launcher is tiny or hidden in Game Mode</th>
          <td>Set it up in Desktop Mode, then use a shortcut that starts the game directly</td>
        </tr>
        <tr>
          <th scope="row">Buttons do nothing in Java</th>
          <td>Start it from Steam, not from the desktop, and check that Controlify is on</td>
        </tr>
      </tbody>
    </table>

    <h2>Minecraft Dungeons and Legends on Steam Deck</h2>
    <p>These are on Steam. You install them like any other game, without a launcher from Discover.</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Game</th>
          <th scope="col">Valve's rating for the Deck</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Minecraft Dungeons II</th>
          <td>Verified. Needs internet, also alone</td>
        </tr>
        <tr>
          <th scope="row">Minecraft Legends</th>
          <td>Playable. You open the keyboard yourself with STEAM + X</td>
        </tr>
        <tr>
          <th scope="row">Minecraft Dungeons</th>
          <td>Unsupported, but most of the 133 player reports on ProtonDB say it runs well. Steam refunds games within 14 days if you played under two hours</td>
        </tr>
      </tbody>
    </table>
    <p>Sources: minecraft.net, the pages of the launchers and mods, Valve's Deck ratings and ProtonDB, read on December 26, 2026. I put this together from them and have not tested the setups on a Deck myself.</p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
