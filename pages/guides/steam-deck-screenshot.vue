<script setup lang="ts">
const CLIENT_2024 = "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/6250522009510700830";
const CLIENT_2025 = "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1797820624441796";
const CLIENT_OCT = "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846651706672670";
const OS_3620 = "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/6146943657174037209";
const OS_394 = "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847286114031077";
const VDF = "https://github.com/ValveSoftware/steam-for-linux/issues/12216";
const KEYBOARD = "https://github.com/ValveSoftware/SteamOS/issues/2937";
const RECORDING = "https://help.steampowered.com/en/faqs/view/23B7-49AD-4A28-9590";

/** Screenshot fixes named in Valve's own update notes, newest first. */
const fixes = [
  { problem: "Pictures come out at 720p although the screen and the game run higher", fixedIn: "SteamOS 3.9.4 Beta, October 2026", href: OS_394 },
  { problem: "A game with screenshots is missing from the filter list", fixedIn: "Steam client, October 13, 2026", href: CLIENT_OCT },
  { problem: "Deleting an uploaded screenshot only removes the copy on the Deck", fixedIn: "Steam client, October 13, 2026", href: CLIENT_OCT },
  { problem: "Media shows only new screenshots until Steam restarts", fixedIn: "Steam client, April 23, 2025", href: CLIENT_2025 },
  { problem: "Taking several screenshots fails while Game Recording is on", fixedIn: "SteamOS 3.6.20, November 2024", href: OS_3620 },
];

const faq = [
  {
    q: "What is the screenshot button on Steam Deck?",
    a: "There is no single button. Hold the STEAM button and press R1, the right bumper. In a game's controller settings you can also put the screenshot action on a back button such as R4.",
  },
  {
    q: "Where are Steam Deck screenshots saved?",
    a: "In ~/.local/share/Steam/userdata/<account number>/760/remote/<app ID>/screenshots, one folder per game. In Game Mode you see them under STEAM, Media. Desktop screenshots made with Spectacle go to the Pictures folder.",
  },
  {
    q: "How do I take a screenshot in Desktop Mode?",
    a: "Open Spectacle from the application menu, under Utilities. It captures the full screen, a window or a rectangle. STEAM + R1 does not capture the desktop.",
  },
  {
    q: "How do I get Steam Deck screenshots onto my phone or PC?",
    a: "For a phone, open the picture in Media and use Share, Send to phone, with the Steam app installed there. For a PC, upload the picture to Steam, or copy the files from the screenshots folder in Desktop Mode.",
  },
  {
    q: "Are screenshots saved on the SD card?",
    a: "No. Steam keeps them with your account data on the internal drive, also for games installed on the SD card.",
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
    seo-title="Steam Deck Screenshot: Take, Find and Copy Them"
    description="Take a Steam Deck screenshot with STEAM + R1, or Spectacle in Desktop Mode. Find the exact folder, copy every picture at once, and fix shots that never save."
    heading="How to take a screenshot on Steam Deck"
    eyebrow="STEAM DECK SCREENSHOTS"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Hold the <strong>STEAM</strong> button and press <strong>R1</strong>, the right bumper. You hear a shutter sound, and the picture is under <strong>STEAM, Media</strong>. On the desktop, use the Spectacle app
      instead.
    </p>

    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Where you are</th>
          <th scope="col">How to take it</th>
          <th scope="col">Where it goes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Game Mode, in a game or a menu</th>
          <td>STEAM + R1</td>
          <td>STEAM, Media</td>
        </tr>
        <tr>
          <th scope="row">Game Mode with a keyboard</th>
          <td>No working key, see below</td>
          <td>-</td>
        </tr>
        <tr>
          <th scope="row">Desktop Mode, the desktop or an app</th>
          <td>Spectacle</td>
          <td>Pictures folder</td>
        </tr>
        <tr>
          <th scope="row">Desktop Mode, in a game started from Steam</th>
          <td>F12</td>
          <td>View, Recordings &amp; Screenshots in Steam</td>
        </tr>
      </tbody>
    </table>

    <p>
      On a docked Deck with a keyboard, F12 does nothing in Game Mode. That is an <a :href="KEYBOARD" target="_blank" rel="noreferrer">open report</a> from October 2026 on Valve's tracker, so use STEAM + R1 on the Deck
      or on the controller.
    </p>

    <h2>Find the screenshots folder</h2>
    <p>Steam makes one folder per game and names it with a number, so the files are hard to find by hand. This builds the path for you. Leave both fields empty to get every game. Nothing you type leaves your browser.</p>
    <GuideScreenshotFolder />
    <p>
      On the Deck, switch to <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode</NuxtLink> and paste the command into <NuxtLink to="/guides/steam-deck-terminal">Konsole</NuxtLink>. It copies the full-size
      pictures and leaves the originals where they are. To open the folder in the Dolphin file manager instead, press Ctrl + L there and paste the path with your account number in it. The <code>.local</code> folder is
      hidden, so you won't see it while browsing.
    </p>
    <p>Only need one game? In Desktop Mode, open Steam and choose <strong>View</strong>, <strong>Recordings &amp; Screenshots</strong>. Right-click a picture and pick <strong>Show on Disk</strong>.</p>

    <h2>Take a screenshot in Desktop Mode</h2>
    <ol class="guide-steps">
      <li>Open the application menu at the bottom left, then <strong>Utilities</strong>, <strong>Spectacle</strong>.</li>
      <li>Choose full screen, active window or rectangular region. Set a delay if you need time to open a menu.</li>
      <li>Press <strong>Save</strong>. The picture goes to Pictures, on newer versions into a Screenshots folder inside it.</li>
    </ol>
    <p>If you use it a lot, right-click the Spectacle icon in the taskbar with L2 and pin it. With a keyboard connected, the Print Screen key opens it too.</p>

    <h2>Put screenshots on one button</h2>
    <p>STEAM + R1 needs two hands in the middle of a fight. A back button is easier:</p>
    <ol class="guide-steps">
      <li>In the game's page, open the controller settings with the gamepad icon.</li>
      <li>Edit the layout and pick a button you don't use, such as <strong>R4</strong>.</li>
      <li>Add a command, and choose <strong>Take Screenshot</strong> in the System tab.</li>
    </ol>
    <p>The layout belongs to that game, so repeat it for the others or save it as a template.</p>

    <h2>Send screenshots to a phone or a PC</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">To</th>
          <th scope="col">Best way</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Your phone</th>
          <td>Open the picture in Media, then Share, Send to phone. You need the Steam app on the phone.</td>
        </tr>
        <tr>
          <th scope="row">A Steam friend</th>
          <td>Share, then send it to a friend or group chat.</td>
        </tr>
        <tr>
          <th scope="row">A PC, a few pictures</th>
          <td>Upload them to Steam as Private and open them on the PC under your profile, Screenshots.</td>
        </tr>
        <tr>
          <th scope="row">A PC, all of them</th>
          <td>Copy them to Pictures/Steam with the command above, then use a USB drive or a sharing app such as LocalSend.</td>
        </tr>
      </tbody>
    </table>
    <p>
      The phone, chat, clipboard and file options came with the <a :href="CLIENT_2024" target="_blank" rel="noreferrer">September 2024 client update</a>. Video clips are separate: Valve's
      <a :href="RECORDING" target="_blank" rel="noreferrer">Game Recording page</a> covers sending those to a PC.
    </p>

    <h2>Screenshot not working or not saved</h2>
    <ol class="guide-steps">
      <li><strong>Restart the Deck</strong> and take one in the Steam menu, then one in a game. That tells you if it is only one game.</li>
      <li><strong>No sound at all?</strong> Hold STEAM and check that the list of shortcuts appears, then test R1 in a game. One of the two buttons may not register.</li>
      <li><strong>Install the updates</strong> under Settings, System. Known bugs are listed below.</li>
      <li>
        <strong>You hear the sound but Media stays empty?</strong> A damaged list file can cause this. In a <a :href="VDF" target="_blank" rel="noreferrer">report on Valve's tracker</a>, removing
        <code>screenshots.vdf</code> fixed it. Close Steam in Desktop Mode, then rename the file so you can put it back:
      </li>
    </ol>
    <pre class="guide-code"><code>cd ~/.local/share/Steam/userdata/*/760 &amp;&amp; mv screenshots.vdf screenshots.vdf.old</code></pre>
    <p>This does not touch the pictures. With more than one account on the Deck, put your account number in place of the star.</p>

    <h3>Bugs Valve has already fixed</h3>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Problem</th>
          <th scope="col">Fixed in</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in fixes" :key="f.problem">
          <th scope="row">{{ f.problem }}</th>
          <td>
            <a :href="f.href" target="_blank" rel="noreferrer">{{ f.fixedIn }}</a>
          </td>
        </tr>
      </tbody>
    </table>

    <h2>Hide the Steam overlay from screenshots</h2>
    <p>Notifications and the performance overlay can end up in the picture. Under <strong>Settings</strong>, <strong>In Game</strong>, Steam has an option to leave its own interface out of screenshots.</p>

    <h2>Related guides</h2>
    <p>
      All button combos are in the <NuxtLink to="/steam-deck-shortcuts">Steam Deck shortcuts cheat sheet</NuxtLink>. Want to use a screenshot as cover art? The
      <NuxtLink to="/guides/steamgriddb-steam-deck">artwork guide</NuxtLink> has a maker that cuts it to the right size.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
