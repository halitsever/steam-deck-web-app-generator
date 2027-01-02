<script setup lang="ts">
const PLUGIN = "https://github.com/s0t7x/decky-sunshine";
const RELEASES = "https://github.com/s0t7x/decky-sunshine/releases";
const ZIP = "https://github.com/s0t7x/decky-sunshine/releases/download/v2026.11.30-34a68a9/Decky.Sunshine.zip";
const CRASH = "https://github.com/s0t7x/decky-sunshine/issues/119";
const PAIR = "https://github.com/s0t7x/decky-sunshine/issues/138";
const BLACK = "https://github.com/s0t7x/decky-sunshine/issues/129";
const NOISE = "https://github.com/s0t7x/decky-sunshine/issues/99";
const SCREEN = "https://github.com/s0t7x/decky-sunshine/issues/113";
const MOONLIGHT = "https://moonlight-stream.org/";
const TIZEN = "https://github.com/brightcraft/moonlight-tizen";
const WEBOS = "https://github.com/mariotaku/moonlight-tv";

const faq = [
  {
    q: "What is the Decky Sunshine plugin?",
    a: "A free plugin for Decky Loader that installs and starts Sunshine on the Steam Deck. Sunshine sends the picture and sound of the Deck to another device, and the free Moonlight app on that device shows it and sends your controls back.",
  },
  {
    q: "Is Decky Sunshine in the Decky store?",
    a: "Yes, but on January 2, 2027 the store had version 2025.10.27, which can't run the current Sunshine. The fixed version is a zip on the project's GitHub page and was waiting for review by the store.",
  },
  {
    q: "Can I turn off the Deck's screen while streaming?",
    a: "No. The developer tested several ways. The one that really switches the screen off also freezes the stream. You can set the brightness to the minimum.",
  },
  {
    q: "What are the username and password?",
    a: "The plugin makes them when it installs Sunshine. Press Show credentials in the plugin to see them. You need them for Sunshine's settings page.",
  },
  {
    q: "Is this how I play my PC's games on the Deck?",
    a: "No, that is the other direction. For that, Sunshine runs on the PC and Moonlight on the Deck. Our Moonlight guide covers it.",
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
    seo-title="Decky Sunshine Plugin: Install, Pair and Fix It"
    description="Stream your Steam Deck to a TV, phone or PC with the Decky Sunshine plugin. Install the version that works, pair Moonlight and fix a black screen."
    heading="Decky Sunshine: stream your Steam Deck to a TV, phone or PC"
    eyebrow="STREAM FROM THE DECK"
    published="2027-01-02"
  >
    <p class="guide-lead">Decky Sunshine turns the Steam Deck into the sender. You see its screen on a TV, tablet, phone or computer that runs the free Moonlight app, and you can play from there.</p>
    <p>
      <strong>Don't install it from the Decky store right now.</strong> The store still has version 2025.10.27, and with the current Sunshine
      <a :href="CRASH" target="_blank" rel="noreferrer">it crashes within seconds</a>. A fixed version is on the project's page. The steps below use that one.
    </p>

    <h2>How to install it</h2>
    <ol class="guide-steps">
      <li>Install <NuxtLink to="/guides/decky-loader">Decky Loader</NuxtLink> if you don't have it.</li>
      <li>Did you install the plugin from the store before? Uninstall it in Decky first. Two copies get in each other's way.</li>
      <li>Press <strong>…</strong>, open the plug icon, then the gear. Under <strong>General</strong>, turn on <strong>Developer mode</strong>.</li>
      <li>
        Open <strong>Developer</strong>. Under <strong>Install Plugin from URL</strong>, paste this address and press <strong>Install</strong>. To copy it, open this page in Desktop Mode:
        <pre class="guide-code" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ ZIP }}</code></pre>
      </li>
      <li>Open <strong>Decky Sunshine</strong>. It installs Sunshine by itself. Wait for the status <strong>Running</strong>, or press <strong>Start Sunshine</strong>.</li>
    </ol>
    <p>
      That is the newest version I found on January 2, 2027. It is marked as a test version and was made on November 30, 2026. Look for a newer one on
      <a :href="RELEASES" target="_blank" rel="noreferrer">the releases page</a>. Once the Decky store has a version from 2026.11.30 or later, take it from there.
    </p>

    <h2>Connect your TV, phone or PC</h2>
    <ol class="guide-steps">
      <li>Install Moonlight on the other device. Put both on the same network.</li>
      <li>Open Moonlight and choose <strong>steamdeck</strong>. Moonlight shows a PIN.</li>
      <li>On the Deck, open the plugin and press <strong>Pair Client</strong>. Pick the request with the right IP address.</li>
      <li>Type the PIN, give the device a name and press <strong>Pair</strong>.</li>
      <li>In Moonlight, open <strong>Desktop</strong>. You now see whatever the Deck shows, also in Game Mode.</li>
    </ol>

    <h2>Where you can get Moonlight</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Device</th>
          <th scope="col">Where to get it</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Google TV, Android TV, Android phone</th>
          <td>Google Play</td>
        </tr>
        <tr>
          <th scope="row">Fire TV</th>
          <td>Amazon Appstore</td>
        </tr>
        <tr>
          <th scope="row">iPhone, iPad, Apple TV</th>
          <td>App Store</td>
        </tr>
        <tr>
          <th scope="row">Windows, Mac, Linux</th>
          <td><a :href="MOONLIGHT" target="_blank" rel="noreferrer">moonlight-stream.org</a></td>
        </tr>
        <tr>
          <th scope="row">LG TV</th>
          <td>Not in LG's store. A <a :href="WEBOS" target="_blank" rel="noreferrer">community app</a> has its own install steps</td>
        </tr>
        <tr>
          <th scope="row">Samsung TV</th>
          <td>Not in Samsung's store. A <a :href="TIZEN" target="_blank" rel="noreferrer">community app</a> works on models from 2020 on, but its development has ended. A streaming stick is easier</td>
        </tr>
      </tbody>
    </table>

    <h2>Fix Decky Sunshine</h2>
    <GuideSunshineFix />
    <p>
      The commands need a password on the Deck. If you never set one, read <NuxtLink to="/guides/steam-deck-sudo-password">how to set a sudo password</NuxtLink>. The fixes come from the plugin's own reports on
      <a :href="CRASH" target="_blank" rel="noreferrer">crashes</a>, <a :href="PAIR" target="_blank" rel="noreferrer">pairing</a>, <a :href="BLACK" target="_blank" rel="noreferrer">the black picture</a> and
      <a :href="NOISE" target="_blank" rel="noreferrer">the garbled picture</a>.
    </p>

    <h2>Decky Sunshine, Steam Link or a cable?</h2>
    <p>
      If you only want Steam games on a TV, try <strong>Steam Link</strong> first. It is Valve's own app, needs no plugin and works with Remote Play. Decky Sunshine is for the rest: it shows the whole Deck, with
      emulators, browsers and other launchers.
    </p>
    <p>For fast games, use a cable. It adds no delay and doesn't depend on your Wi-Fi. The <NuxtLink to="/guides/steam-deck-tv">TV guide</NuxtLink> covers docks, cables and Steam Link.</p>

    <h2>How to remove it</h2>
    <p>Uninstall the plugin in Decky. Sunshine and your paired devices stay on the Deck. To delete those as well, run this in Konsole:</p>
    <pre class="guide-code"><code>sudo -i flatpak uninstall --delete-data dev.lizardbyte.app.Sunshine</code></pre>

    <p>
      Sources: the <a :href="PLUGIN" target="_blank" rel="noreferrer">plugin's readme</a>, code and reports, the <a :href="SCREEN" target="_blank" rel="noreferrer">developer's tests with the screen off</a> and
      Moonlight's site, read on January 2, 2027. I have not run it on a Deck.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
