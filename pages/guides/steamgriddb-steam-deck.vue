<script setup lang="ts">
const faq = [
  {
    q: "How do I get a SteamGridDB API key?",
    a: "Log in at steamgriddb.com with your Steam account, open Preferences from your profile and choose the API tab. Create a key if there is none yet, copy it and paste it into the app that asked for it. It is free.",
  },
  {
    q: "Do I need an API key for SGDBoop or the Decky plugin?",
    a: "Neither setup guide asks for one. A key is for other programs that fetch art by themselves, such as UWPHook, Steam Tinker Launch or an emulator frontend.",
  },
  {
    q: "What size is Steam library artwork?",
    a: "Valve's sizes are 600 x 900 pixels for the cover, 920 x 430 for the wide cover and 3840 x 1240 for the background, which also works at 1920 x 620. The logo is a transparent PNG, 1280 pixels wide or 720 tall.",
  },
  {
    q: "What is SteamGridDB Boop?",
    a: "SGDBoop is SteamGridDB's small helper app. Once installed, buttons on the SteamGridDB website apply an image straight to a game or non-Steam shortcut in your Steam library, so you do not download and set it by hand.",
  },
  {
    q: "Does SGDBoop work on Steam Deck?",
    a: "Yes, in Desktop Mode. SGDBoop is on Flathub as com.steamgriddb.SGDBoop, which the Discover Software Center installs. On Linux, SteamGridDB says you may need to restart Steam before the new art appears.",
  },
  {
    q: "Why does SGDBoop say it could not find any non-Steam apps or mods?",
    a: "In SGDBoop's issue tracker, that error came from a Steam Beta update in July 2026 and was fixed in SGDBoop 1.4.0. Update SGDBoop from Discover, check that the shortcut exists in Steam, then restart Steam.",
  },
  {
    q: "Is SteamGridDB made by Valve?",
    a: "No. SteamGridDB states that it is not affiliated with Valve Corporation or the Steam platform. Decky Loader, which runs the SteamGridDB plugin in Game Mode, is also a community project.",
  },
  {
    q: "Can I change the artwork of a non-Steam game?",
    a: "Yes. Both SGDBoop and the Decky Loader plugin list non-Steam shortcuts, so a website shortcut made with this generator can get a cover, hero image, logo and icon like any game.",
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
    seo-title="SteamGridDB on Steam Deck: Boop, Decky Plugin, API Key"
    description="Add SteamGridDB art to Steam Deck with SGDBoop or the Decky plugin, get your API key, fix Boop, or make your own cover in the right size on this page."
    heading="Custom artwork for Steam Deck shortcuts with SteamGridDB"
    eyebrow="STEAMGRIDDB"
    published="2026-11-28"
    updated="2026-12-26"
  >
    <p class="guide-lead">
      A website you add with this generator shows up in your library without artwork, under a name like <code>YouTube.sh</code>. SteamGridDB, a community site of game artwork, can turn it into a proper cover with a
      background and logo. There are two ways to apply that art on a Steam Deck: SGDBoop from Desktop Mode, or the SteamGridDB plugin for Decky Loader in Game Mode. If nobody has made art for it,
      <a href="#make-your-own">make your own below</a>.
    </p>

    <h2>What SteamGridDB is</h2>
    <p>
      <a href="https://www.steamgriddb.com/" target="_blank" rel="noreferrer">SteamGridDB</a>
      collects user-uploaded images in the formats the Steam library uses: grids (the covers), heroes (the wide banner at the top of a game page), logos and icons. It says on every page that it is not affiliated with
      Valve or Steam. Before you pick art, rename your shortcut in its Properties in Steam, for example from <code>YouTube.sh</code> to <code>YouTube</code>, so the library looks right.
    </p>

    <h2>Option 1: SGDBoop in Desktop Mode</h2>
    <p>
      SGDBoop is SteamGridDB's helper app. Its <a href="https://www.steamgriddb.com/boop" target="_blank" rel="noreferrer">Boop page</a> describes it as a tool that applies assets from SteamGridDB directly to your Steam
      library with one click.
    </p>
    <ol class="guide-steps">
      <li>Switch to Desktop Mode (STEAM, Power, Switch to Desktop). See the <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> for the controls.</li>
      <li>
        Open the Discover Software Center and install <strong>SGDBoop</strong>. It comes from
        <a href="https://flathub.org/apps/com.steamgriddb.SGDBoop" target="_blank" rel="noreferrer">Flathub</a>
        as <code>com.steamgriddb.SGDBoop</code>.
      </li>
      <li>In a browser on the desktop, open steamgriddb.com/boop and log in if asked. Use the test button there: the browser asks whether to open <code>sgdb://</code> links with SGDBoop. Allow it.</li>
      <li>Flip the switch on the same page to show the Boop buttons while you browse SteamGridDB.</li>
      <li>Find the art you want, hover over it and use the button for non-Steam apps. SGDBoop asks which of your non-Steam shortcuts it is for.</li>
      <li>Restart Steam. SteamGridDB notes that on Linux you may need a restart before the art appears, and that icons always need one.</li>
    </ol>
    <p>If nothing changes, SteamGridDB's troubleshooting is to exit Steam completely from its menu and start it again, and to run the test button once more to check the browser still hands links to SGDBoop.</p>

    <h2>When SGDBoop is not working</h2>
    <p>
      Many reports in
      <a href="https://github.com/SteamGridDB/SGDBoop/issues" target="_blank" rel="noreferrer">SGDBoop's issue tracker</a>
      come down to an old version after a Steam update. Work through these in order:
    </p>
    <ul>
      <li>
        <strong>Update SGDBoop.</strong> Open Discover in Desktop Mode and install any update for SGDBoop. Version 1.4.1 fixed the case on SteamOS where the test popup opened but the game picker never appeared, after
        Valve moved a Steam file that SGDBoop reads. The newest release on GitHub is 1.4.4, from October 2026; Flathub can lag a few hours behind a release.
      </li>
      <li>
        <strong>"Could not find any non-Steam apps or mods".</strong> In July 2026 a Steam Beta update caused this error, and SGDBoop 1.4.0 fixed it. On an older SGDBoop, updating fixes it; leaving the Steam Beta in
        Steam's settings is the other way out.
      </li>
      <li><strong>Nothing happens when you click a Boop button.</strong> Run the test button on steamgriddb.com/boop again and allow the browser to open the link with SGDBoop.</li>
      <li><strong>The art still does not show.</strong> Exit Steam from its menu and start it again. Icons always need this restart.</li>
    </ul>
    <p>
      SGDBoop writes a log file, and the test popup shows where it is. Its README says to set the <code>SGDBOOP_DEBUG</code> environment variable to 1 for more detail; with the Flathub version, run
      <code>flatpak override --user --env=SGDBOOP_DEBUG=1 com.steamgriddb.SGDBoop</code> in Konsole. Attach that log if you open an issue.
    </p>

    <h2>Option 2: the SteamGridDB plugin for Decky Loader</h2>
    <p>
      Decky Loader is a community plugin loader for Steam Deck's Game Mode, not a Valve product. Its
      <a href="https://github.com/SteamGridDB/decky-steamgriddb" target="_blank" rel="noreferrer">SteamGridDB plugin</a>
      lets you browse and apply art without leaving Game Mode. From the plugin's README:
    </p>
    <ol class="guide-steps">
      <li>Install Decky Loader by following <a href="https://wiki.deckbrew.xyz/en/user-guide/install" target="_blank" rel="noreferrer">its install guide</a>.</li>
      <li>Open the Quick Access menu, open Decky's Plugins Browser, find <strong>SteamGridDB</strong> and press Install.</li>
      <li>In your library, focus the shortcut, press the Start button (or the cog on its game page) and choose <strong>Change Artwork...</strong>.</li>
    </ol>
    <p>The README lists support for non-Steam shortcuts, changing icons, and picking images from local files as well as from SteamGridDB.</p>
    <p>
      If something in Game Mode misbehaves after you add plugins, Valve's
      <a href="https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28" target="_blank" rel="noreferrer">troubleshooting guide</a>
      asks you to exit or disable third-party applications installed through Desktop Mode and test again.
    </p>

    <h2>Which way to choose</h2>
    <ul>
      <li><strong>SGDBoop</strong> is one app from Discover and changes nothing in Game Mode itself. You pick art in a desktop browser.</li>
      <li><strong>The Decky plugin</strong> works from the couch in Game Mode, but it needs Decky Loader, a third-party add-on.</li>
    </ul>

    <h2 id="api-key">Get a SteamGridDB API key</h2>
    <p>
      Some programs download covers from SteamGridDB on their own and ask you for a key first. Examples are UWPHook, Steam Tinker Launch, Playnite's SteamGridDB extension and several emulator frontends. The key is free
      and tied to your account:
    </p>
    <ol class="guide-steps">
      <li>Open <a href="https://www.steamgriddb.com/profile/preferences/api" target="_blank" rel="noreferrer">the API page in your SteamGridDB preferences</a>.</li>
      <li>Log in. SteamGridDB uses your Steam account, so there is no separate password. Check that the login page is on steamcommunity.com before you type anything.</li>
      <li>Create a key if there is none yet, and copy it.</li>
      <li>Paste it into the SteamGridDB or API key field in the settings of your program.</li>
    </ol>
    <p>
      Treat the key like a password. If a program says it is invalid, copy it again without spaces at the ends, then try a new key. A SteamGridDB key is not the same as a Steam Web API key, and one does not work in place
      of the other. Setup guides for SGDBoop and the Decky plugin do not ask for a key at all.
    </p>

    <h2 id="make-your-own">Make your own cover, background or icon</h2>
    <p>
      Small websites and home-made shortcuts often have nothing on SteamGridDB. Choose a picture, or just type a name, and download the image in the size Steam expects. Your picture stays in your browser and is not
      uploaded.
    </p>
    <GuideArtworkMaker />
    <h3>Put the image into Steam</h3>
    <p>In Desktop Mode, open the Steam client and go to your library:</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Image</th>
          <th scope="col">Size in pixels</th>
          <th scope="col">Where to set it</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Cover</th>
          <td>600 x 900</td>
          <td>Right-click the game in the grid, Manage, Set Custom Artwork</td>
        </tr>
        <tr>
          <th scope="row">Wide cover</th>
          <td>920 x 430</td>
          <td>The same menu, on the wide tile the game has under Recent Games</td>
        </tr>
        <tr>
          <th scope="row">Background</th>
          <td>3840 x 1240, or 1920 x 620</td>
          <td>Open the game's page, right-click the banner, Set Custom Background</td>
        </tr>
        <tr>
          <th scope="row">Logo</th>
          <td>1280 wide or 720 tall, transparent PNG</td>
          <td>Right-click the banner, Set Custom Logo</td>
        </tr>
        <tr>
          <th scope="row">Icon</th>
          <td>256 x 256</td>
          <td>Right-click the game, Properties, then the small square next to its name</td>
        </tr>
      </tbody>
    </table>
    <p>
      Cover, background and logo sizes come from
      <a href="https://partner.steamgames.com/doc/store/assets/libraryassets" target="_blank" rel="noreferrer">Valve's page for developers</a>. Keep faces and text near the middle of the background: Valve only promises
      that the central 860 x 380 pixels of the full size stay visible when the window changes.
    </p>

    <h2>Make a shortcut worth decorating</h2>
    <p>No shortcut yet? The generator turns any website into a non-Steam game that opens full screen in Chrome:</p>
    <GuideSteps url="https://www.youtube.com" name="YouTube" />

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
