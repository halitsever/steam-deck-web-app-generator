<script setup lang="ts">
const faq = [
  {
    q: "Can you watch Netflix on Steam Deck?",
    a: "Yes, in a web browser. Netflix lists Chrome, Firefox, Edge and Opera as browsers that play on Linux, which SteamOS is based on. Add netflix.com to Steam as a non-Steam game and it opens from Game Mode.",
  },
  {
    q: "Is there a Netflix app for Steam Deck?",
    a: "No. Netflix has no app for SteamOS or any other Linux system, and it is not on the Steam store. The usual replacement is a browser shortcut to netflix.com in your Steam library.",
  },
  {
    q: "Can you download Netflix shows on Steam Deck to watch offline?",
    a: "No. Netflix downloads only work in its app on Android, iPhone, iPad, Amazon Fire tablets and Chromebooks with the Google Play Store. A browser on the Deck can only stream, so for a flight, download on a phone or tablet.",
  },
  {
    q: "What quality does Netflix play in on Steam Deck?",
    a: "Netflix lists up to Full HD (1080p) for browsers on Linux. That is already more than the Deck's built-in 1280 x 800 screen shows. 4K is not available in a Linux browser, so a docked Deck on a 4K TV still tops out at 1080p.",
  },
  {
    q: "Does the Netflix plan with ads work on Steam Deck?",
    a: "Netflix's page about its plan with ads names no browser that is excluded. It says a few devices can't use the plan because the Netflix app or software on them can't be updated, so keep Chrome current.",
  },
  {
    q: "Why does Netflix show error M7701-1003 on Steam Deck?",
    a: "The browser's protected content part is switched off or out of date. In Chrome, open chrome://components, find Widevine Content Decryption Module, click Check for update and restart Chrome. Then check that sites are allowed to play protected content.",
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
    seo-title="Netflix on Steam Deck: Setup, Quality and Error Fixes"
    description="There is no Netflix app for Steam Deck, but it plays in Chrome. Add it to Game Mode, set up the buttons, fix error M7701-1003 and see what quality you get."
    heading="How to watch Netflix on Steam Deck"
    eyebrow="STEAM DECK NETFLIX"
    published="2026-11-18"
    updated="2026-12-25"
  >
    <p class="guide-lead">
      Yes, you can watch Netflix on Steam Deck. There is no Netflix app for SteamOS, so you watch netflix.com in a browser. The steps below add it to your Steam library as a non-Steam game, and it then opens full screen
      in Chrome straight from Game Mode.
    </p>

    <h2>What works and what does not</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Question</th>
          <th scope="col">On Steam Deck</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Netflix app</th>
          <td>None for SteamOS. Use a browser.</td>
        </tr>
        <tr>
          <th scope="row">Browsers</th>
          <td>Chrome 117, Firefox 129, Edge 118 or Opera 92, or anything later</td>
        </tr>
        <tr>
          <th scope="row">Video quality</th>
          <td>Up to 1080p, if your plan includes it</td>
        </tr>
        <tr>
          <th scope="row">4K when docked</th>
          <td>No, Netflix does not offer it on Linux</td>
        </tr>
        <tr>
          <th scope="row">Offline downloads</th>
          <td>No, streaming only</td>
        </tr>
      </tbody>
    </table>
    <p>
      The browser versions and the 1080p limit come from Netflix's
      <a href="https://help.netflix.com/en/node/30081" target="_blank" rel="noreferrer">system requirements page</a>. The same page says Netflix can't guarantee it will work on Linux and that its support team can't help
      with Linux devices. If something breaks, the fixes further down are the place to start.
    </p>

    <h2>Add Netflix to Game Mode</h2>
    <GuideSteps url="https://www.netflix.com" name="Netflix" />

    <h2>Sign in and pick a profile</h2>
    <p>
      Sign in to Netflix once in Chrome on the desktop and the shortcut opens already signed in, because it shares that Chrome profile. You can also sign in from inside the shortcut: press STEAM + X to bring up the
      keyboard. Use the right trackpad to move the pointer in the profile picker and the player.
    </p>

    <h2>Control Netflix with the Steam Deck buttons</h2>
    <p>
      The Netflix website does not have a controller layout like the one on a TV. It does have
      <a href="https://help.netflix.com/en/node/24855" target="_blank" rel="noreferrer">keyboard shortcuts</a>, and Steam lets you put a keyboard key on any button. Select Netflix in your library, press the gamepad icon,
      edit the layout and assign the keys you use most. This set covers a whole episode:
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Button</th>
          <th scope="col">Key</th>
          <th scope="col">What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">A</th>
          <td>Space</td>
          <td>Play or pause</td>
        </tr>
        <tr>
          <th scope="row">B</th>
          <td>Esc</td>
          <td>Leave full screen</td>
        </tr>
        <tr>
          <th scope="row">X</th>
          <td>S</td>
          <td>Skip intro</td>
        </tr>
        <tr>
          <th scope="row">Y</th>
          <td>F</td>
          <td>Full screen</td>
        </tr>
        <tr>
          <th scope="row">D-pad left and right</th>
          <td>Left and right arrow</td>
          <td>Back or forward 10 seconds</td>
        </tr>
      </tbody>
    </table>
    <p>The button choice is only a suggestion. The keys are Netflix's own and work while a video is playing.</p>

    <h2>Fix Netflix error M7701-1003 and videos that will not play</h2>
    <p>
      Netflix videos are protected, and Chrome plays them with a part called Widevine. When it is missing, old or switched off, the site opens and the menus work, but videos stop with an error. For
      <a href="https://help.netflix.com/en/node/27451" target="_blank" rel="noreferrer">error M7701-1003</a> Netflix gives these steps. Do them in Desktop Mode:
    </p>
    <ol class="guide-steps">
      <li>
        In Chrome, open <strong>Settings</strong>, <strong>Privacy and security</strong>, <strong>Site settings</strong>, <strong>Additional content settings</strong>, <strong>Protected content IDs</strong>. Turn on
        <strong>Sites can play protected content</strong>.
      </li>
      <li>Go to <strong>chrome://components</strong>, find <strong>Widevine Content Decryption Module</strong> and click <strong>Check for update</strong>.</li>
      <li>If it says <strong>Component updated</strong>, close Chrome completely, open it again and try a video.</li>
      <li>Still broken? Open <strong>Discover</strong> and install any update for Chrome. The last step is to uninstall Chrome there and install it again.</li>
    </ol>
    <p>
      To find out whether Chrome is the problem, install Firefox from Discover and play the same title there. Firefox is on Netflix's list for Linux too. It may ask to turn on DRM the first time, and you need to allow
      it.
    </p>

    <h2>Picture quality on the Deck and on a TV</h2>
    <p>
      The Deck's own screen is 1280 x 800, so 1080p video is already sharper than it can show. The limit matters when you dock it. On a 4K TV, Netflix in a Linux browser still sends 1080p at most, and the Netflix app on
      the TV or a streaming stick will look better. Your plan counts as well: according to Netflix's
      <a href="https://help.netflix.com/en/node/24926" target="_blank" rel="noreferrer">plans page</a>, Basic stops at 720p, while Standard goes to 1080p.
    </p>

    <h2>Watching without internet</h2>
    <p>
      You can't save Netflix titles on the Deck.
      <a href="https://help.netflix.com/en/node/54816" target="_blank" rel="noreferrer">Downloads</a> are a feature of the Netflix app on Android phones and tablets, iPhone, iPad, Amazon Fire tablets and Chromebooks with
      the Google Play Store. For a trip, download on one of those, or play video files you already own on the Deck with a player such as VLC from Discover.
    </p>

    <h2>Other apps for the same library</h2>
    <p>
      The same kind of shortcut works for
      <NuxtLink to="/guides/steam-deck-youtube">YouTube</NuxtLink> and <NuxtLink to="/guides/steam-deck-spotify">Spotify</NuxtLink>. If you want one browser for every site instead, see the
      <NuxtLink to="/guides/steam-deck-web-browser">web browser guide</NuxtLink>. To give the Netflix entry a proper cover, follow the <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink>.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
