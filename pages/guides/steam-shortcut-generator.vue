<script setup lang="ts">
const faq = [
  {
    q: "How do I create a desktop shortcut for a Steam game?",
    a: "Right-click the game in your Steam library, open Manage and choose Add desktop shortcut. To make shortcuts for games that are not installed, or for another computer, paste their store links into the generator on this page.",
  },
  {
    q: "How do I find a game's Steam app ID?",
    a: "It is the number in the address of the store page. In store.steampowered.com/app/620/Portal_2/ the app ID is 620.",
  },
  {
    q: "Does deleting a Steam shortcut from the desktop uninstall the game?",
    a: "No. The shortcut only tells Steam which game to start. Delete it like any other file, and the game stays in your library and on the disk.",
  },
  {
    q: "Why does my Steam desktop shortcut have no icon?",
    a: "On Windows, the shortcut points to an icon file in Steam's steam\\games folder. If that file is missing, for example after a reinstall, Windows shows a blank page. Delete the shortcut and add it again from Steam, or choose another icon in its properties.",
  },
  {
    q: "Can a Steam shortcut start a non-Steam game?",
    a: "Yes, a steam://rungameid link also works for non-Steam games you added to your library, but with a long ID instead of the store's app ID. Let Steam make that shortcut. You can copy the ID out of it.",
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
    seo-title="Steam Shortcut Generator: Desktop Icons for Any Game"
    description="Paste Steam store links and download desktop shortcuts for Windows, Steam Deck, Linux or Mac, one by one or as a ZIP. Also for ES-DE and Cocoon on Android."
    heading="Steam shortcut generator"
    eyebrow="STEAM SHORTCUTS"
    published="2027-01-01"
  >
    <p class="guide-lead">Paste the store links of your games and download a shortcut for each one. A double-click then starts the game through Steam. Nothing is uploaded: your browser makes the files.</p>

    <GuideSteamShortcuts />

    <h2>Or let Steam make the shortcut</h2>
    <p>For a game on the computer in front of you, Steam does it in two clicks and adds the game's icon:</p>
    <ol class="guide-steps">
      <li>Open your library and right-click the game. To do several at once, select them with Ctrl or Shift first.</li>
      <li>Open <strong>Manage</strong> and choose <strong>Add desktop shortcut</strong>.</li>
    </ol>
    <p>The generator helps where Steam does not:</p>
    <ul>
      <li>The game is not installed yet. Valve says the link <a href="https://developer.valvesoftware.com/wiki/Steam_browser_protocol" target="_blank" rel="noreferrer">installs the game if necessary</a>.</li>
      <li>You are preparing shortcuts for another computer.</li>
      <li>You want the games in the Start menu or a folder, not on the desktop.</li>
      <li>You start Steam games from a frontend on an Android handheld.</li>
    </ul>

    <h2>Find the app ID of a game</h2>
    <p>
      It is the number in the address of the store page: in <code>store.steampowered.com/app/<strong>620</strong>/Portal_2/</code> it is 620. You do not have to copy it out, the generator reads it from the link and takes
      the name from there too. If you only have the number, write <code>620, Portal 2</code>.
    </p>

    <h2 id="no-icon">The shortcut has no icon</h2>
    <p>
      A shortcut from this page carries no picture of the game on Windows and Mac, because the icon file is on your computer and not in the link. On Linux it uses the icon name that Steam uses, so the picture appears if
      Steam has the icon on that computer.
    </p>
    <p>To set the icon on Windows, also for a shortcut that Steam made and that turned blank:</p>
    <ol class="guide-steps">
      <li>Right-click the shortcut and open <strong>Properties</strong>, then the <strong>Web Document</strong> tab.</li>
      <li>Click <strong>Change Icon</strong>, then <strong>Browse</strong>.</li>
      <li>
        Look in <code>C:\Program Files (x86)\Steam\steam\games</code>, where Steam keeps its icons, or pick the game's own <code>.exe</code>. Steam opens the game's folder under <strong>Manage</strong>,
        <strong>Browse local files</strong>.
      </li>
    </ol>
    <p>If Steam made the shortcut, deleting it and adding it again from the library is quicker.</p>

    <h2>Steam Deck and Linux</h2>
    <p>
      In Desktop Mode, put the <code>.desktop</code> file on the desktop or in <code>~/.local/share/applications</code>. You do not need one for Game Mode: every Steam game is in the library there already. For a website
      in Game Mode, use the <NuxtLink to="/">web app generator</NuxtLink>. For a program from outside Steam, see <NuxtLink to="/guides/add-non-steam-game">how to add a non-Steam game</NuxtLink>.
    </p>

    <h2>ES-DE and Cocoon on Android</h2>
    <p>
      These frontends read small text files that hold the app ID and pass it to an app such as GameHub Lite or GameNative. ES-DE wants <code>.steam</code> files with only the number. Cocoon wants <code>.steamappid</code>
      files. The generator writes both. On the handheld itself, NaviVani's open-source
      <a href="https://github.com/NaviVani-dev/Steam-Shortcut-Generator" target="_blank" rel="noreferrer">Steam Shortcut Generator app</a> also lets you search for games by name.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
