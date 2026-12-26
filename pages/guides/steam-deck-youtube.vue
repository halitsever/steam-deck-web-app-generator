<script setup lang="ts">
const REPORT = "https://github.com/ValveSoftware/SteamOS/issues/3056";
const SHUTDOWN = "https://github.com/ValveSoftware/SteamOS/issues/2812";
const FIREFOX = "https://github.com/ValveSoftware/SteamOS/issues/2395";
const VT_GLITCH = "https://github.com/shy1132/VacuumTube/issues/303";
const VT_CRASH = "https://github.com/shy1132/VacuumTube/issues/328";
const VT_BARS = "https://github.com/shy1132/VacuumTube/issues/164";
const KEYS = "https://support.google.com/youtube/answer/7631406";
/** Keys from YouTube's keyboard shortcuts page; the button choice is ours. */
const keys = [
  { button: "A", key: "K", does: "Play or pause" },
  { button: "Y", key: "F", does: "Full screen on and off" },
  { button: "X", key: "/", does: "Go to the search box" },
  { button: "D-pad left", key: "J", does: "Back 10 seconds" },
  { button: "D-pad right", key: "L", does: "Forward 10 seconds" },
  { button: "R1", key: "Shift + N", does: "Next video" },
  { button: "L1", key: "C", does: "Captions on and off" },
];
const DOWNLOADS = "https://support.google.com/youtube/answer/11977233";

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
    q: "Why does YouTube glitch on Steam Deck?",
    a: "The part of the graphics chip that decodes video returns broken frames for a few seconds while the sound goes on. Valve's bug tracker has reports for Chrome and Firefox. Turning off hardware video decoding stops it, and people there say SteamOS 3.10 fixes it.",
  },
  {
    q: "Can you download YouTube videos on Steam Deck?",
    a: "With YouTube Premium, the YouTube website has a Download button under a video in the browser. The videos play only on youtube.com while you are signed in, they are not files you can copy. Without Premium there is no official way.",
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
    seo-title="YouTube on Steam Deck: Game Mode Setup and Glitch Fix"
    description="Watch YouTube on Steam Deck in Game Mode with a Chrome shortcut or the VacuumTube TV app. If videos glitch or flicker, one setting stops it. Both are here."
    heading="YouTube on Steam Deck: watch in Game Mode and fix glitching"
    eyebrow="STEAM DECK YOUTUBE"
    published="2026-11-26"
    updated="2026-12-26"
  >
    <p class="guide-lead">
      Yes, you can watch YouTube on Steam Deck. Google does not make a YouTube app for SteamOS, so there is nothing official to install from the Steam store or Discover. You watch youtube.com in a browser, or in an app
      that wraps it, and add that to your library so it opens from Game Mode like a game.
    </p>
    <p>Picture breaking up while the sound plays on? Go to <a href="#glitching">the glitch fix</a>.</p>

    <h2>Four ways to watch</h2>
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
          <th scope="row">FreeTube</th>
          <td>A private player that needs no account. It has no controller menus, so you use the trackpad</td>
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

    <h3>Control YouTube with the Deck's buttons</h3>
    <p>
      The website has <a :href="KEYS" target="_blank" rel="noreferrer">keyboard shortcuts</a>, and Steam can put a key on any button. Select the shortcut in your library, press the gamepad icon, edit the layout and
      assign these:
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
        <tr v-for="k in keys" :key="k.key">
          <th scope="row">{{ k.button }}</th>
          <td>{{ k.key }}</td>
          <td>{{ k.does }}</td>
        </tr>
      </tbody>
    </table>
    <p>The buttons are a suggestion, the keys are YouTube's own.</p>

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

    <h2>3. FreeTube: no account, no ads</h2>
    <p>
      FreeTube is in Discover too, and you add it to Steam the same way as VacuumTube. It keeps your subscriptions and history on the Deck and does not sign in to Google. Controller support is
      <a href="https://github.com/FreeTubeApp/FreeTube/issues/4277" target="_blank" rel="noreferrer">still an open request</a>, so it suits Desktop Mode better than the sofa.
    </p>

    <h2>4. Watch in a browser in Desktop Mode</h2>
    <p>
      For a quick video, switch to Desktop Mode, open a browser you installed from Discover, such as Chrome or Firefox, and go to youtube.com. On the desktop, the right trackpad moves the pointer and R2 clicks. The
      <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the rest of the controls. If you also want to visit other sites from Game Mode, add Chrome itself as well. The
      <NuxtLink to="/guides/steam-deck-web-browser">web browser guide</NuxtLink> covers that.
    </p>

    <h2 id="glitching">YouTube glitching on Steam Deck: how to stop it</h2>
    <p>
      The picture turns into blocks, jumps between two frames or flashes, the sound carries on, and after a few seconds it is fine again. Your Deck is not broken. It is a fault in hardware video decoding that
      <a :href="REPORT" target="_blank" rel="noreferrer">Deck owners reported to Valve</a> for Chrome and Firefox, on the desktop and in Game Mode apps. If flashing images are a risk for you, change the setting before
      you watch.
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">You watch in</th>
          <th scope="col">Turn this off</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Chrome or a Chrome shortcut</th>
          <td>Settings, System, <strong>Use graphics acceleration when available</strong>, then Relaunch. The command below is the more exact way</td>
        </tr>
        <tr>
          <th scope="row">Firefox</th>
          <td>Open <code>about:config</code> and set <code>media.hardware-video-decoding.enabled</code> to false</td>
        </tr>
        <tr>
          <th scope="row">VacuumTube</th>
          <td><strong>Hardware Decoding</strong> in the VacuumTube settings. That is what worked in <a :href="VT_GLITCH" target="_blank" rel="noreferrer">its own bug report</a></td>
        </tr>
      </tbody>
    </table>
    <p>
      In Chrome you can switch off only the video part and keep the rest of the graphics acceleration. This is the fix from the report to Valve. Run it in
      <NuxtLink to="/guides/steam-deck-terminal">Konsole</NuxtLink>, then close Chrome completely and open it again. It also covers shortcuts made with this generator, because they start the same Chrome:
    </p>
    <pre class="guide-code"><code>flatpak override --user --env=LIBVA_DRIVER_NAME=disabled com.google.Chrome</code></pre>
    <p>To undo it later:</p>
    <pre class="guide-code"><code>flatpak override --user --unset-env=LIBVA_DRIVER_NAME com.google.Chrome</code></pre>
    <p>The processor does the decoding after that, so the battery drains faster. Choosing 720p in the player keeps the load down, and on the Deck's 800-line screen you lose little.</p>

    <h3>Does a SteamOS update fix it?</h3>
    <p>
      It looks that way. Two people in the same report moved to SteamOS 3.10, which has newer video firmware, turned hardware decoding back on and saw no more glitches. On December 26, 2026, 3.10 was in the Beta channel
      and the stable version was 3.9.10. You can wait for the stable release and use the setting above until then. After you update, undo the change and see if the picture stays clean.
    </p>

    <h3>Other YouTube problems on the Deck</h3>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Problem</th>
          <th scope="col">What to do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">The Deck freezes or switches off during a video</th>
          <td>Reported for <a :href="SHUTDOWN" target="_blank" rel="noreferrer">1440p60 videos at 2x speed</a>. Pick 1080p or lower, or play at normal speed</td>
        </tr>
        <tr>
          <th scope="row">Firefox stutters with many tabs open</th>
          <td>Turn off hardware decoding and close tabs. It is an <a :href="FIREFOX" target="_blank" rel="noreferrer">open report</a></td>
        </tr>
        <tr>
          <th scope="row">VacuumTube goes gray and hangs in Game Mode</th>
          <td>A <a :href="VT_CRASH" target="_blank" rel="noreferrer">new report</a> from December 2026 with no fix yet. Use the Chrome shortcut for now</td>
        </tr>
        <tr>
          <th scope="row">Black bars all around on a TV</th>
          <td>Open the shortcut's Properties in Steam and set the game resolution to 1280 x 720. This <a :href="VT_BARS" target="_blank" rel="noreferrer">worked for a VacuumTube user</a></td>
        </tr>
      </tbody>
    </table>

    <h2>YouTube Music on Steam Deck</h2>
    <p>
      YouTube Music has no SteamOS app either. Follow the Chrome steps above with <code>https://music.youtube.com</code> as the Site URL and YouTube Music as the name, and it gets its own entry in Game Mode. For the
      desktop, Discover has <strong>YTMDesktop</strong>, an unofficial player. If you use Spotify, see the <NuxtLink to="/guides/steam-deck-spotify">Spotify guide</NuxtLink>.
    </p>

    <h2>Download videos for offline</h2>
    <p>
      YouTube Premium members get a <a :href="DOWNLOADS" target="_blank" rel="noreferrer">Download button</a> under videos on youtube.com, and the videos then play on the same site without internet. Google's page does
      not mention Linux, so try one video in airplane mode before a trip.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
