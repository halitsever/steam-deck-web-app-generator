<script setup lang="ts">
const faq = [
  {
    q: "Is there an Amazon Luna app for Steam Deck?",
    a: "No. Amazon's Luna app is for Fire TV, Fire tablets and select Samsung and LG smart TVs. On computers and phones Luna runs in a web browser at luna.amazon.com, which is what the Steam Deck shortcut on this page opens.",
  },
  {
    q: "Does Amazon support Luna on Steam Deck?",
    a: "Not officially. Amazon's list of compatible browsers covers Chrome on PC, Mac, Chromebook and Android, Edge on PC and Mac, and Safari on iPhone and iPad. Linux and SteamOS are not on it. Amazon says Luna may work on other devices in Chrome, but gameplay quality and some features may not work as expected.",
  },
  {
    q: "Is Amazon Luna included with Prime?",
    a: "Prime includes Amazon Luna Standard: a curated selection of games to stream, GameNight party games and PC games you can claim and keep. Amazon Luna Premium is an upgrade with a larger game library, open to Prime and non-Prime members. Cloud gaming is only offered in the countries Amazon lists for it.",
  },
  {
    q: "Which countries is Amazon Luna cloud gaming available in?",
    a: "Amazon lists 14: the United States, the United Kingdom, Canada, Germany, France, Italy, Spain, Austria, Poland, the Netherlands, Belgium, Sweden, Portugal and Luxembourg. Your Prime membership has to be from the country you live in. In other countries Prime members can claim PC games through Luna but not stream them.",
  },
  {
    q: "What happened to Luna+?",
    a: "Amazon renamed it. Its Luna FAQ from October 2025 says Luna Premium is the new name for the Luna+ subscription, and that existing Luna+ subscriptions move to Luna Premium automatically.",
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
    seo-title="Amazon Luna on Steam Deck: Play It from Game Mode"
    description="Play Amazon Luna on Steam Deck in Game Mode: add luna.amazon.com as a Chrome shortcut with this generator, and check what Amazon supports before you start."
    heading="How to play Amazon Luna on Steam Deck"
    eyebrow="STEAM DECK AMAZON LUNA"
    published="2026-12-01"
  >
    <p class="guide-lead">
      Amazon Luna is Amazon's cloud gaming service. Its app is made for Fire TV, Fire tablets and some Samsung and LG TVs, and everywhere else Luna runs in a browser at luna.amazon.com. On a Steam Deck that means Chrome.
      This page shows how to add Luna to Game Mode as its own shortcut with the generator, and what Amazon's help pages say about browsers, countries and controllers.
    </p>

    <h2>Check what Amazon supports first</h2>
    <ul>
      <li>
        <strong>Browser.</strong> Amazon's
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GUFHUSX8X324T4XE" target="_blank" rel="noreferrer">compatible devices and browsers</a>
        page lists Chrome 83 or newer on PC and Mac, Chrome 86 or newer on Chromebook and Android, Edge 90 or newer on PC and Mac, and Safari on iPhone and iPad. Linux and SteamOS are not on the list. The same page says
        you may be able to use Luna on other devices in Chrome, but gameplay quality and other features may not work as expected. That is where the Steam Deck sits.
      </li>
      <li>
        <strong>Country.</strong> Amazon's
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=TXHVI0WFpYnGXsA0Gm" target="_blank" rel="noreferrer">list of Luna countries</a>
        offers cloud gaming in the United States, the United Kingdom, Canada, Germany, France, Italy, Spain, Austria, Poland, the Netherlands, Belgium, Sweden, Portugal and Luxembourg. Your Prime membership must be from
        the country you live in. In other countries, Prime members can claim PC games through Luna but cannot stream them.
      </li>
      <li>
        <strong>Subscription.</strong>
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GQJAJ9XM9GFBRZVQ" target="_blank" rel="noreferrer">Amazon Luna Standard</a>
        comes with Prime and includes a curated library of games to stream, GameNight party games and PC games to claim.
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GE3T9ZS5KU3PT9NQ" target="_blank" rel="noreferrer">Amazon Luna Premium</a>
        adds a larger library and is open to non-Prime members too. Amazon's
        <a href="https://www.amazongamestudios.com/en-us/news/articles/new-luna-faq" target="_blank" rel="noreferrer">Luna FAQ</a>
        says Premium is the new name for Luna+.
      </li>
      <li>
        <strong>Network.</strong> Amazon asks for a
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GY3RAJ5X7Y3GNZVC" target="_blank" rel="noreferrer">sustained 10 Mbps</a>
        for 1080p, recommends 5 GHz Wi-Fi over 2.4 GHz and suggests turning off VPNs and proxies while you play. Streaming at 1080p can use up to 10 GB an hour.
      </li>
    </ul>

    <h2>Add Luna to Game Mode with the generator</h2>
    <p>The generator has no Luna preset. You give it the Luna address and a name, and it builds a script that adds a Chrome shortcut for that address to your library.</p>
    <GuideSteps url="https://luna.amazon.com" name="Amazon Luna" />

    <h2>Set up Chrome before your first game</h2>
    <p>The shortcut uses your normal Chrome profile, so do these once in Chrome on the desktop and they carry over to Game Mode:</p>
    <ul>
      <li>Open luna.amazon.com and sign in with your Amazon account.</li>
      <li>
        Turn on hardware acceleration. Amazon's
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=G9YQLKRHC4SVR5ME" target="_blank" rel="noreferrer">setup troubleshooting</a>
        asks Chrome users to check it at <code>chrome://settings/?search=hardware</code>, and to keep JavaScript on and the zoom at 100%.
      </li>
      <li>If Chrome asks for permission to use your keyboard and mouse on the Luna page, Amazon says to select <strong>Allow</strong>.</li>
    </ul>

    <h2>Controls</h2>
    <p>
      Amazon's
      <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GYNLANRYMK4WTXSS" target="_blank" rel="noreferrer">controller list</a>
      for Windows, Mac and Chromebook names the Luna Controller, Xbox One, DualShock 4, DualSense, Switch Pro and Stadia controllers, and mouse and keyboard. The Steam Deck's own controls are not on it. Amazon notes that
      other controllers may work, but not all features may be available.
    </p>
    <p>
      The generator does not change Chrome's flatpak permissions or set a controller layout. Edge is the other browser Amazon supports on PC and Mac, and the
      <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming guide</NuxtLink> covers Microsoft's Edge setup for the Deck, including the permission that lets Edge see the Deck's controls. If a Luna game
      ignores the Deck's buttons in Chrome, that Edge shortcut can open luna.amazon.com instead of xbox.com/play.
    </p>

    <h2>Other cloud gaming on the Deck</h2>
    <p>
      NVIDIA makes its own Steam Deck app, covered in the <NuxtLink to="/guides/steam-deck-geforce-now">GeForce NOW guide</NuxtLink>. To stream games from your own PC instead of the cloud, see the
      <NuxtLink to="/guides/steam-deck-moonlight">Moonlight guide</NuxtLink>.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
