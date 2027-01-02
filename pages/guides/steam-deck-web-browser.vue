<script setup lang="ts">
const faq = [
  {
    q: "Does the Steam Deck have a web browser?",
    a: "Not in Game Mode out of the box, but the empty Non-Steam tab of your library offers to install Chrome. Desktop Mode is a full Linux desktop where you can install a browser such as Chrome or Firefox from the Discover Software Center. To browse from Game Mode, add that browser to your Steam library as a non-Steam game.",
  },
  {
    q: "How do I open a browser on Steam Deck?",
    a: "Once a browser is in your library, open the Library in Game Mode, go to the Non-Steam tab and launch it like a game. If that tab is still empty, Steam offers to install Chrome for you right there. Otherwise press the STEAM button, choose Power, then Switch to Desktop, and open a browser there.",
  },
  {
    q: "Can you browse the internet in Steam Deck Game Mode?",
    a: "Yes, after you add a browser such as Google Chrome to Steam from Desktop Mode. It then runs full screen in Game Mode, and STEAM + X brings up the on-screen keyboard for typing addresses.",
  },
  {
    q: "What is the best browser for Steam Deck?",
    a: "Chrome if you want the quickest setup in Game Mode, Edge for Xbox Cloud Gaming, Brave if you want ads blocked without an add-on, and Firefox if you already use it. All four install from Discover in Desktop Mode.",
  },
  {
    q: "Is there a browser in the Steam Deck menu itself?",
    a: "Not from Valve. The community Web Browser plugin for Decky Loader adds one to the main menu, built on the Chromium Embedded Framework inside Steam. Its README warns that this version has known security flaws.",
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
    seo-title="Steam Deck Web Browser: How to Open One in Game Mode"
    description="Open a web browser on Steam Deck: install Chrome from the Non-Steam tab in Game Mode, or add Firefox, Edge or Brave from Desktop Mode. Which one to pick."
    heading="Use a web browser in Steam Deck Game Mode"
    eyebrow="STEAM DECK WEB BROWSER"
    published="2026-11-26"
    updated="2026-12-27"
  >
    <p class="guide-lead">
      Steam Deck has no web browser in Game Mode until you add one. Desktop Mode is a regular Linux desktop with a browser a few clicks away, and any browser you install there can be added to your Steam library so it
      opens from Game Mode like a game. You can add the whole browser, or one website as its own launcher.
    </p>

    <h2>The quick way: install Chrome without leaving Game Mode</h2>
    <ol class="guide-steps">
      <li>Press the <strong>STEAM</strong> button and open <strong>Library</strong>.</li>
      <li>Press <strong>R1</strong> until you reach the <strong>Non-Steam</strong> tab.</li>
      <li>If the tab is empty, Steam explains what it is for and offers to add Chrome. Accept, wait for the install, then start Chrome from the same tab.</li>
    </ol>
    <p>
      The offer is only there while the tab is empty, so it is gone once you have added any other app.
      <a href="https://beebom.com/how-install-google-chrome-steam-deck/" target="_blank" rel="noreferrer">Beebom's walkthrough</a> shows the screens. If you don't see it, or the install hangs, use Desktop Mode as below.
    </p>

    <h2>Open a browser in Desktop Mode</h2>
    <ol class="guide-steps">
      <li>Press the <strong>STEAM</strong> button, choose <strong>Power</strong>, then <strong>Switch to Desktop</strong>.</li>
      <li>Install a browser such as Google Chrome or Firefox from the <strong>Discover Software Center</strong> on the taskbar, then open it.</li>
      <li>
        Browse with the right trackpad as the mouse and press <strong>STEAM + X</strong> for the on-screen keyboard. If nothing opens, see
        <NuxtLink to="/guides/steam-deck-keyboard">keyboard not showing up in Desktop Mode</NuxtLink>.
      </li>
    </ol>
    <p>That works, but you leave your games behind. The next section puts any browser in Game Mode instead.</p>

    <h2>Add a browser to Game Mode</h2>
    <p>
      Valve's
      <a href="https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C" target="_blank" rel="noreferrer">Steam Deck Desktop FAQ</a>
      describes the steps for any desktop app:
    </p>
    <ol class="guide-steps">
      <li>From the STEAM menu, select Power, then <strong>Switch to Desktop</strong>.</li>
      <li>Install a browser such as Google Chrome from the Discover Software Center. The <NuxtLink to="/guides/install-chrome-steam-deck">Chrome install guide</NuxtLink> covers this step.</li>
      <li>Open the Steam client, click <strong>Add a Game</strong> in the lower left corner, then <strong>Add a Non-Steam Game</strong>, and pick the browser from the list.</li>
      <li>Select <strong>Return to Gaming Mode</strong> on the desktop. The browser now shows up in your library under <strong>Non-Steam</strong>.</li>
    </ol>
    <p>
      From then on, open the <strong>Library</strong> in Game Mode, go to the <strong>Non-Steam</strong> tab and launch the browser like any game. You get the full browser with tabs and an address bar. The
      <NuxtLink to="/guides/add-non-steam-game">non-Steam game guide</NuxtLink> explains renaming the shortcut and giving it cover art.
    </p>

    <h3>Controls once it is open</h3>
    <p>
      Valve's FAQ notes that <strong>STEAM + X</strong> brings up the on-screen keyboard while Steam is running, which you need for typing addresses. For a pointer on the trackpad, open the shortcut's controller settings
      and pick a layout; Microsoft's and NVIDIA's Steam Deck guides use the <strong>Gamepad with Mouse Trackpad</strong> template for their browser shortcuts. The
      <NuxtLink to="/steam-deck-shortcuts">shortcuts cheat sheet</NuxtLink> lists the other combos Valve documents, including how to right-click.
    </p>

    <h2>Best browser for Steam Deck</h2>
    <p>
      Discover installs browsers as flatpaks from Flathub. Valve's FAQ says flatpak apps go onto the writable part of the drive, so SteamOS updates do not remove them. Flathub marks some browser packages as verified by
      their maker and others as community-provided:
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Browser</th>
          <th scope="col">Pick it for</th>
          <th scope="col">Package on Flathub</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Google Chrome</th>
          <td>The quickest setup in Game Mode, and one-site shortcuts</td>
          <td>Community-provided, not verified by Google</td>
        </tr>
        <tr>
          <th scope="row">Firefox</th>
          <td>Your Firefox logins and add-ons</td>
          <td>Verified by Mozilla</td>
        </tr>
        <tr>
          <th scope="row">Microsoft Edge</th>
          <td>Xbox Cloud Gaming</td>
          <td>Community-provided, not verified by Microsoft</td>
        </tr>
        <tr>
          <th scope="row">Brave</th>
          <td>Ad blocking with no add-on</td>
          <td>Verified by Brave Software</td>
        </tr>
      </tbody>
    </table>
    <p>
      Any of them works in Game Mode once added to Steam. Use the one that already holds your logins and bookmarks. Two cases point to a specific browser: Microsoft's
      <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming setup</NuxtLink> uses Edge, and the shortcuts this generator makes open in Chrome.
    </p>

    <h2>Add one website as its own launcher</h2>
    <p>
      For a site you open often, a dedicated shortcut is quicker: it lands straight on that site, full screen, with no browser bars in the way. That is what this generator makes. Each shortcut runs Chrome in kiosk mode
      for a single address, so you can have one for YouTube, one for Netflix and so on, each with its own entry in the library.
    </p>
    <GuideSteps url="https://example.com" name="ExampleSite" />
    <p>
      There are walkthroughs for specific services too:
      <NuxtLink to="/guides/steam-deck-youtube">YouTube</NuxtLink>, <NuxtLink to="/guides/steam-deck-netflix">Netflix</NuxtLink>, <NuxtLink to="/guides/steam-deck-discord">Discord</NuxtLink>,
      <NuxtLink to="/guides/steam-deck-spotify">Spotify</NuxtLink>, <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming</NuxtLink>,
      <NuxtLink to="/guides/steam-deck-geforce-now">GeForce NOW</NuxtLink> and <NuxtLink to="/guides/steam-deck-amazon-luna">Amazon Luna</NuxtLink>.
    </p>

    <h2>A browser inside the Steam menu: the Decky plugin</h2>
    <p>
      If you already run Decky Loader, the community
      <a href="https://github.com/jessebofill/DeckWebBrowser" target="_blank" rel="noreferrer">Web Browser plugin</a>
      adds a browser to the Steam Deck's main menu, with no Desktop Mode trip. Its README lists tabs, favorites, a search bar and tabs that keep running in the background, so music or a video can play while you are in a
      game. It is installed from the Decky Loader store; install Decky Loader first with <a href="https://wiki.deckbrew.xyz/en/user-guide/install" target="_blank" rel="noreferrer">its install guide</a>.
    </p>
    <p>
      Know the trade-off before you use it. The plugin runs on the Chromium Embedded Framework built into Steam, and its README warns that this version has known security flaws and advises caution on unfamiliar sites.
      Decky Loader is not a Valve product either. For everyday browsing, a browser from Discover gets its own updates.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
