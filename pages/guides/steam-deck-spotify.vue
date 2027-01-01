<script setup lang="ts">
const faq = [
  {
    q: "Can you get Spotify on Steam Deck?",
    a: "Yes. Play it from your phone over Bluetooth, install Spotify from the Discover Software Center in Desktop Mode, or use Spotify's web player at open.spotify.com in Chrome. The app and the web player can both be added to the Game Mode library.",
  },
  {
    q: "Can I listen to Spotify while playing a game on Steam Deck?",
    a: "Yes. Valve says you can run a desktop app at the same time as a game and names listening to music as an example. Start Spotify, press play, then launch the game from your library.",
  },
  {
    q: "Can I play music from my phone through the Steam Deck?",
    a: "Yes. Turn on Show all devices in the Deck's Bluetooth settings, pair the phone and choose the Deck as its output. The music is mixed with the game sound.",
  },
  {
    q: "Why does Spotify have no sound on my Steam Deck?",
    a: "Recent versions of the app use PipeWire for sound, which fails for some people. Add the line --audio-api=pulseaudio to spotify-flags.conf in ~/.var/app/com.spotify.Client/config and start Spotify again.",
  },
  {
    q: "Is there a Spotify plugin for Steam Deck?",
    a: "Not an official one. With Decky Loader, the MusicControl plugin from Decky's store controls the Spotify app from the Quick Access menu, and the community plugin Deckify plays Spotify itself as a Spotify Connect device. Deckify needs Spotify Premium.",
  },
  {
    q: "Is the Spotify app on Discover made by Spotify?",
    a: "No. Flathub labels the Spotify flatpak a community-provided package that is not verified by, affiliated with or supported by Spotify. Spotify also says on its own Linux page that Linux is not a platform it actively supports.",
  },
  {
    q: "Why does the Spotify web player say playback of protected content is not enabled?",
    a: "Spotify's help page says the web player needs protected content turned on. In Chrome, open chrome://settings/content, choose open.spotify.com and set Protected content IDs to Allow or Default.",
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
    seo-title="Spotify on Steam Deck: 4 Ways to Play It While Gaming"
    description="Play Spotify on Steam Deck while you game: from your phone over Bluetooth, the Discover app, the web player or a Decky plugin. With the fix for no sound."
    heading="Listen to Spotify on Steam Deck while you play"
    eyebrow="SPOTIFY ON STEAM DECK"
    published="2026-11-28"
    updated="2027-01-01"
  >
    <p class="guide-lead">
      Yes, Spotify plays on a Steam Deck while a game runs. The quickest way needs no install: pair your phone over Bluetooth and the Deck mixes its music into the game sound. To keep everything on the Deck, install
      Spotify from Discover and add it to your library.
    </p>

    <h2>Which way fits you?</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Way</th>
          <th scope="col">You skip tracks</th>
          <th scope="col">You need</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><a href="#phone">Phone</a></th>
          <td>On the phone</td>
          <td>Bluetooth</td>
        </tr>
        <tr>
          <th scope="row"><a href="#app">App</a></th>
          <td>STEAM menu</td>
          <td>Desktop Mode once</td>
        </tr>
        <tr>
          <th scope="row"><a href="#web">Web player</a></th>
          <td>STEAM menu</td>
          <td>Chrome</td>
        </tr>
        <tr>
          <th scope="row"><a href="#plugin">Plugin</a></th>
          <td>Quick Access</td>
          <td>Decky Loader</td>
        </tr>
      </tbody>
    </table>

    <h2 id="phone">1. Play it from your phone over Bluetooth</h2>
    <p>The Deck can act as a Bluetooth speaker. Spotify stays on the phone, so it takes no memory from the game, and your headphones on the Deck play both.</p>
    <ol class="guide-steps">
      <li>Open the Bluetooth screen on your phone so that other devices can find it.</li>
      <li>On the Deck, press STEAM and open <strong>Settings</strong>, then <strong>Bluetooth</strong>. Turn on <strong>Show all devices</strong>.</li>
      <li>Pick your phone and confirm the pairing on both screens.</li>
      <li>Play a song and choose the Deck as the output on the phone. Start your game.</li>
    </ol>
    <p>
      The phone does not show up? Pair it in Desktop Mode instead, from the Bluetooth settings next to the clock. They have the same Show all devices option, as
      <a href="https://dammit.nl/steamdeck-bluetooth-audio.html" target="_blank" rel="noreferrer">this owner describes</a>. Bluetooth headphones and a phone at the same time can stutter, so use a cable for the headphones
      if you hear gaps.
    </p>

    <h2 id="app">2. Install the Spotify app from Discover</h2>
    <ol class="guide-steps">
      <li>Press STEAM, open <strong>Power</strong> and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> explains the controls.</li>
      <li>Open the <strong>Discover Software Center</strong>, search for <strong>Spotify</strong> and press <strong>Install</strong>.</li>
      <li>Open Spotify on the desktop once and log in. STEAM + X brings up the keyboard.</li>
      <li>In the Steam client, click <strong>Add a Game</strong>, then <strong>Add a Non-Steam Game</strong>, tick <strong>Spotify</strong> and click <strong>Add Selected Programs</strong>.</li>
      <li>Double-click <strong>Return to Gaming Mode</strong>. Spotify is in your library under <strong>Non-Steam</strong>.</li>
    </ol>
    <p>Two things to know about this version:</p>
    <ul>
      <li>
        <a href="https://flathub.org/apps/com.spotify.Client" target="_blank" rel="noreferrer">Flathub</a>
        labels the Spotify flatpak (<code>com.spotify.Client</code>) as community-provided: it is not verified by, affiliated with or supported by Spotify.
      </li>
      <li>
        Spotify's own
        <a href="https://www.spotify.com/us/download/linux/" target="_blank" rel="noreferrer">Linux download page</a>
        calls Spotify for Linux a spare-time project of its engineers and says Linux is not a platform Spotify actively supports, so the app may behave differently from the Windows and Mac versions.
      </li>
    </ul>

    <h3 id="no-sound">Spotify on Steam Deck has no sound</h3>
    <p>If games have sound and Spotify is silent or says it can't play the song, try these in order:</p>
    <ol class="guide-steps">
      <li>
        Press play again inside Spotify and check its own volume slider. For one Deck owner who <a href="https://github.com/flathub/com.spotify.Client/issues/403" target="_blank" rel="noreferrer">reported this</a> in
        October 2026, pressing play was the fix.
      </li>
      <li>
        Switch the app to the older sound system. Recent versions use PipeWire, and the package's
        <a href="https://github.com/flathub/com.spotify.Client#pipewire-and-pulseaudio" target="_blank" rel="noreferrer">own notes</a> give PulseAudio as the way back. Close Spotify, open Konsole in Desktop Mode and
        paste:
        <pre class="guide-code"><code>mkdir -p ~/.var/app/com.spotify.Client/config
echo "--audio-api=pulseaudio" >> ~/.var/app/com.spotify.Client/config/spotify-flags.conf</code></pre>
      </li>
      <li>Start Spotify again. To undo the change, delete the line from <code>spotify-flags.conf</code>.</li>
    </ol>
    <p>
      A song that stops after a few seconds can be a damaged cache. Close Spotify and delete the folder <code>~/.var/app/com.spotify.Client/cache</code>. Spotify builds it again, but songs you saved for offline use may
      have to be downloaded once more.
    </p>

    <h2 id="web">3. Use the web player in Chrome</h2>
    <p>
      Spotify's
      <a href="https://support.spotify.com/us/article/web-player-help/" target="_blank" rel="noreferrer">web player help page</a>
      lists Chrome, Firefox, Edge and Opera as supported desktop browsers. With the Chrome flatpak from Discover (see <NuxtLink to="/guides/install-chrome-steam-deck">installing Chrome on Steam Deck</NuxtLink>), the
      generator turns <code>open.spotify.com</code> into its own Game Mode shortcut that opens full screen:
    </p>
    <GuideSteps url="https://open.spotify.com" name="Spotify" />
    <p>
      If the web player shows a message that playback of protected content is not enabled, Spotify's help page gives the Chrome fix: open <code>chrome://settings/content</code>, select <code>open.spotify.com</code> and
      set <strong>Protected content IDs</strong> to Allow or Default. Do it once in Chrome on the desktop; the shortcut uses the same Chrome profile, so it keeps the setting and your login.
    </p>

    <h2 id="plugin">4. Add a Decky Loader plugin</h2>
    <p>
      Decky Loader is a community plugin loader that adds extra panels to the Quick Access menu, the one behind the <strong>...</strong> button. Install it with
      <a href="https://wiki.deckbrew.xyz/en/user-guide/install" target="_blank" rel="noreferrer">its install guide</a>. It is not a Valve product, so a SteamOS update can break it until it is updated. Two plugins cover
      Spotify:
    </p>
    <ul>
      <li>
        <a href="https://github.com/martinpl/MusicControl" target="_blank" rel="noreferrer">MusicControl</a>
        is in Decky's plugin store and controls any player that supports the standard Linux media controls, the Spotify flatpak included. Start Spotify from Game Mode, not the desktop, and leave it running. It then shows
        up in the plugin, so you can pause or skip from Quick Access without leaving the game.
      </li>
      <li>
        <a href="https://github.com/adv-inn/Deckify" target="_blank" rel="noreferrer">Deckify</a>
        plays Spotify on its own. It uses librespot, an open-source Spotify client, to turn the Deck into a Spotify Connect device you control from Quick Access or from your phone. It is not in the plugin store: its
        README installs it with a script. It needs Spotify Premium, because librespot only works with Premium accounts, and you register your own app at developer.spotify.com to get the Client ID its login asks for.
      </li>
    </ul>

    <h2>Music while you play</h2>
    <p>
      Valve's
      <a href="https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C" target="_blank" rel="noreferrer">Desktop FAQ</a>
      says you can run a desktop app at the same time as a game, and lists listening to music as one of the reasons to do it. In Game Mode:
    </p>
    <ol class="guide-steps">
      <li>Launch Spotify, or your Spotify shortcut, from the library and start a playlist.</li>
      <li>Press <strong>STEAM</strong>, go to your library and launch the game. The music keeps playing.</li>
      <li>To skip a track or pause, press STEAM. Spotify is in the left-hand menu next to the game.</li>
    </ol>
    <p>The game's own music plays on top of Spotify, so turn it down in the game's audio settings if the two clash.</p>
    <p>Voice chat works the same way: the <NuxtLink to="/guides/steam-deck-discord">Discord on Steam Deck guide</NuxtLink> shows how to stay in a voice channel while you play.</p>

    <h2>Phone, app, web player or plugin?</h2>
    <ul>
      <li><strong>The phone</strong> is the quickest to set up and uses nothing on the Deck, but your phone has to stay near and charged.</li>
      <li><strong>The app</strong> is one install from Discover and opens like any desktop program, but it is a community package of a client Spotify does not actively support on Linux.</li>
      <li><strong>The web player</strong> is on Spotify's supported browser list, needs Chrome plus one setting, and opens full screen without tabs or an address bar.</li>
      <li><strong>MusicControl</strong> adds controls for the app to Quick Access; <strong>Deckify</strong> replaces the app with its own player but needs Premium and a developer app of your own.</li>
    </ul>
    <p>They all play the same account, so if one misbehaves after an update, another is a quick fallback.</p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
