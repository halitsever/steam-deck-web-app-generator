<script setup lang="ts">
const faq = [
  {
    q: "Can you watch YouTube on Steam Deck?",
    a: "Yes. Steam Deck has no official YouTube app, but youtube.com works in Chrome or Firefox. Add it to your library as a non-Steam game and it opens from Game Mode like a game.",
  },
  {
    q: "Is there a YouTube app for Steam Deck?",
    a: "Not from Google. There is no YouTube app on the Steam store or an official one in Discover. The usual options are a Chrome shortcut to youtube.com, made with this generator, or VacuumTube, an unofficial open-source app that wraps YouTube's TV interface.",
  },
  {
    q: "How do I watch YouTube in Game Mode?",
    a: "Switch to Desktop Mode once, install Chrome from Discover, then use the generator to add a youtube.com shortcut to Steam. Back in Game Mode, it is in your library under Non-Steam and opens full screen.",
  },
  {
    q: "Can I open youtube.com/tv in a browser on Steam Deck?",
    a: "Usually not. VacuumTube's README says YouTube blocks the TV interface in browsers unless the request comes from one of its console or TV apps. VacuumTube itself gets around this by acting as the YouTube app.",
  },
  {
    q: "Do I stay signed in to YouTube in the shortcut?",
    a: "Yes. The generated shortcut uses your normal Chrome profile, so if you sign in to YouTube in Chrome on the desktop, you are signed in when you open the shortcut in Game Mode. YouTube Premium works the same way once you are signed in.",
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
    seo-title="YouTube on Steam Deck: Is There an App? 3 Ways to Watch"
    description="Yes, you can watch YouTube on Steam Deck. There is no official app, so use a Chrome shortcut in Game Mode, the VacuumTube TV app or Desktop Mode."
    heading="How to watch YouTube on Steam Deck, in Game Mode or on the desktop"
    eyebrow="STEAM DECK YOUTUBE"
    published="2026-11-26"
    updated="2026-12-08"
  >
    <p class="guide-lead">
      Yes, you can watch YouTube on Steam Deck. Google does not make a YouTube app for SteamOS, so there is nothing official to install from the Steam store or Discover. You watch youtube.com in a browser, or in an app
      that wraps it, and add that to your library so it opens from Game Mode like a game.
    </p>

    <h2>Three ways to watch</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Way</th>
          <th scope="col">What you get</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Chrome shortcut</th>
          <td>The normal youtube.com site, full screen in Game Mode, with your account, comments and playlists</td>
        </tr>
        <tr>
          <th scope="row">VacuumTube</th>
          <td>YouTube's TV and console interface, with big buttons you move through with the controller</td>
        </tr>
        <tr>
          <th scope="row">Desktop Mode</th>
          <td>youtube.com in a browser window, for a quick video with no setup</td>
        </tr>
      </tbody>
    </table>

    <h2>1. Add YouTube to Game Mode with Chrome</h2>
    <p>
      Google's
      <a href="https://support.google.com/youtube/answer/78358" target="_blank" rel="noreferrer">YouTube system requirements</a>
      list the newest version of Google Chrome for basic viewing, and Chrome is the browser the generated shortcut uses. These steps turn youtube.com into its own entry in your Steam library:
    </p>
    <GuideSteps url="https://www.youtube.com" name="YouTube" />

    <h3>Using YouTube in the shortcut</h3>
    <p>
      The shortcut opens the regular desktop YouTube site, not a TV layout. Move the pointer with the trackpad to pick videos, and press STEAM + X when you need to type a search. To sign in, either do it once in Chrome
      on the desktop or sign in inside the shortcut with the on-screen keyboard. If you have YouTube Premium, signing in is all it takes.
    </p>

    <h2>2. VacuumTube: YouTube's TV interface</h2>
    <p>
      <a href="https://github.com/shy1132/VacuumTube" target="_blank" rel="noreferrer">VacuumTube</a> is an unofficial, open-source desktop app that wraps YouTube Leanback, the interface YouTube uses on consoles and
      smart TVs. Its README explains that YouTube blocks that interface in normal browsers, which is why it comes as an app and not a bookmark. It adds controller and touch support, with optional settings such as
      SponsorBlock. It is not made by Google or Valve, so read the README before you install it.
    </p>
    <ol class="guide-steps">
      <li>Press STEAM, open <strong>Power</strong> and choose <strong>Switch to Desktop</strong>.</li>
      <li>Open the <strong>Discover Software Center</strong>, search for <strong>VacuumTube</strong> and press <strong>Install</strong>. Discover installs the Flathub version.</li>
      <li>Open Steam on the desktop, click <strong>Add a Game</strong> in the lower left corner, then <strong>Add a Non-Steam Game</strong>. Tick VacuumTube and add it.</li>
      <li>Double-click <strong>Return to Gaming Mode</strong>. VacuumTube is in your library under <strong>Non-Steam</strong>.</li>
    </ol>
    <p>
      If the buttons do not move through the menus, press A on VacuumTube in your library, select the gamepad icon and choose a gamepad layout. The
      <NuxtLink to="/guides/add-non-steam-game">non-Steam game guide</NuxtLink>
      covers renaming the shortcut and giving it artwork.
    </p>

    <h2>3. Watch in a browser in Desktop Mode</h2>
    <p>
      For a quick video, switch to Desktop Mode, open a browser you installed from Discover, such as Chrome or Firefox, and go to youtube.com. On the desktop, the right trackpad moves the pointer and R2 clicks. The
      <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the rest of the controls. If you also want to visit other sites from Game Mode, add Chrome itself as well. The
      <NuxtLink to="/guides/steam-deck-web-browser">web browser guide</NuxtLink> covers that.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
