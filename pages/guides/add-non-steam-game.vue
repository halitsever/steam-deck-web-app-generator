<script setup lang="ts">
const faq = [
  {
    q: "Does adding a non-Steam game let Steam update it?",
    a: "No. Valve's help page says it only adds a shortcut in the Steam client. Steam does not download updates for the game and does not treat it as proof of ownership.",
  },
  {
    q: "How do I add Epic Games or GOG games to Steam?",
    a: "Use Add a Non-Steam Game to My Library, click Browse and pick the game's program file in the folder where the Epic Games Store or GOG installed it. The game then appears in your Steam library.",
  },
  {
    q: "How do I rename a non-Steam game in Steam?",
    a: "Right-click it in your Library, open Properties and change the name in the Shortcut section. The same window holds its target, start folder and launch options.",
  },
  {
    q: "Where do non-Steam games show up on Steam Deck?",
    a: "In Game Mode, under the Non-Steam tab of your library. They launch like any other game.",
  },
  {
    q: "Why is my game missing from the Add a Non-Steam Game window on Steam Deck?",
    a: "The list only shows installed desktop apps. Click Browse, and if the file still does not show, change the file type filter at the bottom of the file window to All Files. A Windows .exe or a downloaded AppImage is not an installed app, so it only appears this way.",
  },
  {
    q: "How do I run a Windows .exe as a non-Steam game on Steam Deck?",
    a: "Add the .exe with Browse and press Play. Since the Steam update of October 13, 2026, Windows programs added this way run in Proton by default. If the game does not start, open Properties, Compatibility and force another Proton version.",
  },
  {
    q: "Can I add Fortnite as a non-Steam game on Steam Deck?",
    a: "Not yet. Epic brought Fortnite to Linux in beta in December 2026, but its FAQ says Steam Deck and Steam Machine lack the Secure Boot support its new anti-cheat needs. Fortnite is on Xbox Cloud Gaming and GeForce NOW, and both run on the Deck.",
  },
  {
    q: "Does this work on the Steam Machine?",
    a: "Yes. Valve's Desktop FAQ covers Steam Deck and Steam Machine together: both switch to the same desktop, and apps added there show up under Non-Steam in the library.",
  },
  {
    q: "Can I add a website as a non-Steam game?",
    a: "Not directly, because a website is not a program in the list. This generator writes a small launcher that opens the site in Chrome and adds that launcher to Steam for you.",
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
    seo-title="How to Add Non-Steam Games to Steam and Steam Deck"
    description="Add non-Steam games to Steam or Steam Deck with Valve's steps, plus fixes for a game missing from the list, Windows .exe files, Proton and Epic or GOG games."
    heading="Add a non-Steam game to Steam or Steam Deck"
    eyebrow="ADD NON-STEAM GAME"
    published="2026-11-28"
    updated="2026-12-26"
  >
    <p class="guide-lead">
      A non-Steam game is any program you add to your Steam library yourself instead of buying it on Steam. It can be a game from another store, an emulator, an app, a browser or a script. Once added, it launches from
      your library like any other game.
    </p>
    <p>
      The short answer: open the Steam desktop client, click <strong>Add a Game</strong> in the lower left corner, choose <strong>Add a Non-Steam Game</strong>, tick the program and click
      <strong>Add Selected Programs</strong>. On Steam Deck you do this in Desktop Mode, then go back to Game Mode and find the game under <strong>Non-Steam</strong>. The sections below cover the cases where it is not
      that simple.
    </p>

    <h2>How to add a non-Steam game to Steam on Windows, Mac or Linux</h2>
    <p>
      Valve's help page
      <a href="https://help.steampowered.com/en/faqs/view/4B8B-9697-2338-40EC" target="_blank" rel="noreferrer">Add Non-Steam Games to a Library</a>
      gives these steps for the Steam client:
    </p>
    <ol class="guide-steps">
      <li>Launch Steam.</li>
      <li>Click the <strong>Games</strong> menu and choose <strong>Add a Non-Steam Game to My Library</strong>.</li>
      <li>Put a check next to the programs you want, or use <strong>Browse</strong> to find one on your computer.</li>
      <li>Click <strong>Add Selected Programs</strong>.</li>
    </ol>
    <p>
      The same window also opens from the <strong>Add a Game</strong> button in the lower left corner of the Library. Valve's page notes that this only adds a shortcut. Steam will not download updates for the game, and
      the shortcut does not count as proof that you own it.
    </p>

    <h3>When the game is not in the list</h3>
    <p>
      The list shows installed programs, and a game from another store is often missing. Click <strong>Browse</strong> and go to the folder the game is installed in. On Windows, pick the game's <code>.exe</code> file. On
      a Mac, pick the game's <code>.app</code>, usually in the Applications folder. On Linux, pick the program or launch script. Click <strong>Open</strong>, make sure the game is ticked in the list, and click
      <strong>Add Selected Programs</strong>.
    </p>
    <p>
      Games from the Epic Games Store, GOG, itch.io or any other store are added this way, from the folder that store installed them to. The shortcut points at a file on that computer, so add it on each computer where
      the game is installed.
    </p>

    <h3>Rename it or change how it starts</h3>
    <p>
      The shortcut gets the program's file name. To change it, right-click the game in your Library and open <strong>Properties</strong>. There you can set its name, the <strong>Target</strong> (the file it runs),
      <strong>Start In</strong> (the folder it starts from) and <strong>Launch Options</strong>. On Linux, including Steam Deck, the <strong>Compatibility</strong> section of the same window can force a Steam Play
      compatibility tool, which is how a Windows-only <code>.exe</code> runs through Proton.
    </p>

    <h3>Change the icon and artwork</h3>
    <p>
      A new shortcut has no cover art. To change the icon, open <strong>Properties</strong> and click the square box next to the name under <strong>Shortcut</strong>, then pick an image file. For the cover, right-click
      the game in the Library grid and choose <strong>Manage</strong> &gt; <strong>Set Custom Artwork</strong>. On the game's page, right-click the wide banner above the <strong>Play</strong> button for
      <strong>Set Custom Background</strong> and <strong>Set Custom Logo</strong>. For ready-made images, see the <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink>.
    </p>

    <h3>What works after you add it</h3>
    <p>
      The overlay, controller settings and screenshots work, and Steam now counts your hours. Achievements, cloud saves and Workshop do not. The full list, with steps for each, is in
      <NuxtLink to="/guides/non-steam-game-features">what works with non-Steam games</NuxtLink>.
    </p>

    <h2>On Steam Deck: from Desktop Mode</h2>
    <p>
      From Valve's
      <a href="https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C" target="_blank" rel="noreferrer">Steam Deck Desktop FAQ</a>:
    </p>
    <ol class="guide-steps">
      <li>From the STEAM menu, select Power, then <strong>Switch to Desktop</strong>.</li>
      <li>Install the app you want, for example from the Discover Software Center.</li>
      <li>Open the Steam client and click <strong>Add a Game</strong> in the lower left corner, then <strong>Add a Non-Steam Game</strong>.</li>
      <li>Find the application in the list and add it.</li>
      <li>Select <strong>Return to Gaming Mode</strong>. The app shows up in your library under the <strong>Non-Steam</strong> tab.</li>
    </ol>
    <p>
      Valve writes the same FAQ for the Steam Machine, so these steps work there too. In Desktop Mode you can also right-click a program or script in the Dolphin file manager and choose <strong>Add to Steam</strong>. If
      that shortcut does not start, remove it and add the file again through the Steam client, where you can check its Target in Properties. If the app you want is a browser, the
      <NuxtLink to="/guides/install-chrome-steam-deck">Chrome on Steam Deck guide</NuxtLink> walks through that case. For Moonlight, the app that streams games from your PC, see the
      <NuxtLink to="/guides/steam-deck-moonlight">Moonlight on Steam Deck guide</NuxtLink>, and for Minecraft the <NuxtLink to="/guides/minecraft-steam-deck">Minecraft on Steam Deck guide</NuxtLink>.
    </p>

    <h3>When the game is not in the list on Steam Deck</h3>
    <p>
      The list in the Add a Non-Steam Game window only shows apps installed on the desktop, such as the ones from Discover. A game you unpacked yourself, a Windows <code>.exe</code> or an AppImage is not one of them.
      Click <strong>Browse</strong> and go to its folder. If the file is still missing, the file window is filtered to application entries: change the file type filter at the bottom of that window to
      <strong>All Files</strong>, select the file, click <strong>Open</strong> and then <strong>Add Selected Programs</strong>.
    </p>
    <p>
      A downloaded AppImage or Linux game file also has to be marked as a program before it starts. In the Dolphin file manager, right-click it, open <strong>Properties</strong> and tick <strong>Is executable</strong> on
      the <strong>Permissions</strong> tab, or run <code>chmod +x</code> on it in the <NuxtLink to="/guides/steam-deck-terminal">terminal</NuxtLink>.
    </p>

    <h3>Windows games (.exe) on Steam Deck: Proton</h3>
    <p>
      SteamOS is Linux, so a Windows game added as a non-Steam game needs Proton, the compatibility layer Steam uses for Windows games. Since the Steam client update of October 13, 2026, Steam picks Proton for such a
      program by itself. Choose a version by hand if the game does not start, or if you added it before that update:
    </p>
    <ol class="guide-steps">
      <li>Add the game's <code>.exe</code> as above, with the file type filter set to <strong>All Files</strong>.</li>
      <li>Back in Game Mode, select the game in the <strong>Non-Steam</strong> tab, press the gear button and open <strong>Properties</strong>.</li>
      <li>Under <strong>Compatibility</strong>, tick <strong>Force the use of a specific Steam Play compatibility tool</strong> and pick a Proton version.</li>
      <li>Press <strong>Play</strong>. The first start takes longer while Proton sets up the game's own Windows folder.</li>
    </ol>
    <p>
      If the <code>.exe</code> is an installer rather than the game, the steps are the same, but the installer puts the game inside that Windows folder: Proton keeps one per shortcut under
      <code>~/.local/share/Steam/steamapps/compatdata/</code>, with the game's files in <code>pfx/drive_c</code>. When the installer finishes, add the installed game's <code>.exe</code> from there as a new non-Steam game
      and remove the installer shortcut.
    </p>

    <h3>Epic, GOG and Amazon games on Steam Deck</h3>
    <p>
      The Epic Games Store, GOG Galaxy and Amazon Games have no Linux apps. The usual route on the Deck is
      <a href="https://flathub.org/apps/com.heroicgameslauncher.hgl" target="_blank" rel="noreferrer">Heroic Games Launcher</a>, an open-source launcher in Discover that logs in to those three stores, installs games and
      runs them with Wine or Proton. Heroic can add an installed game to Steam for you; restart Steam afterwards so the shortcut appears.
    </p>
    <p>
      Games with anti-cheat may still refuse to start. Fortnite is the common case: Epic
      <a href="https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta" target="_blank" rel="noreferrer">brought it to Linux in beta</a> on December 2, 2026, but says Steam Deck and Steam
      Machine do not support the Secure Boot features its anti-cheat relies on. A cloud service runs such a game on a remote PC instead: Fortnite is on
      <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming</NuxtLink> and <NuxtLink to="/guides/steam-deck-geforce-now">GeForce NOW</NuxtLink>.
    </p>
    <p>
      To play a game installed on your PC rather than on the Deck, stream it: the <NuxtLink to="/guides/steam-deck-moonlight">Moonlight guide</NuxtLink> covers streaming any PC game to the Deck and adding the stream to
      Game Mode.
    </p>

    <h2>Add a website as a non-Steam game</h2>
    <p>
      A website is not an installed app, so it does not appear in that list. The generator gets around this by writing a small launcher script that opens the site in Chrome, then adding the script to Steam with
      <code>steamos-add-to-steam</code>. You run one file in Desktop Mode and the shortcut is in your library when you go back to Game Mode.
    </p>
    <GuideSteps url="https://example.com" name="ExampleSite" />

    <h2>If the shortcut does not appear</h2>
    <p>
      You can add the launcher by hand with Valve's steps above. In the Add a Non-Steam Game window, use <strong>Browse</strong> to pick <code>~/Documents/ExampleSite.sh</code> (or whatever you called it) and add it.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
