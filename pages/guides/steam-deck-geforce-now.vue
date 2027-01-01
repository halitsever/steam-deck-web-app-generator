<script setup lang="ts">
const faq = [
  {
    q: "Is there a GeForce NOW app for Steam Deck?",
    a: "Yes. NVIDIA makes a GeForce NOW app for Steam Deck. You download its installer in Desktop Mode, and it adds GeForce NOW to your Steam library as a non-Steam game that you launch from Game Mode.",
  },
  {
    q: "Where do I download GeForce NOW for Steam Deck?",
    a: "Open NVIDIA's download page (gfn.link/download) in Desktop Mode on the Deck. It gives you a file called GeForceNOWSetup.bin. NVIDIA says the app cannot be installed from the web browser and must be downloaded to the device.",
  },
  {
    q: "Why does the GeForce NOW installer ask me to choose an application?",
    a: "The downloaded file is not marked as executable yet. Right-click GeForceNOWSetup.bin, open Properties, tick Is executable on the Permissions tab and run it again, or run chmod +x GeForceNOWSetup.bin in Konsole from the Downloads folder.",
  },
  {
    q: "How do I use the trackpad as a mouse in GeForce NOW?",
    a: "While GeForce NOW is open, press STEAM, choose Controller settings and set Current Button Layout to Gamepad with Mouse Trackpad. NVIDIA also suggests setting the right trackpad's Click to Left Mouse Click under Edit Layout, Trackpads.",
  },
  {
    q: "What internet speed does GeForce NOW need on Steam Deck?",
    a: "NVIDIA lists 15 Mbps for HD at up to 60 FPS and 25 Mbps for 1080p at 60 FPS, with under 80 ms of latency to an NVIDIA data center. It recommends 5 GHz Wi-Fi or a wired connection, which on the Deck means a dock with Ethernet.",
  },
  {
    q: "How much data does GeForce NOW use per hour?",
    a: "Up to 6.75 GB an hour at 15 Mbps, which NVIDIA lists for HD at 60 FPS, and up to 11.25 GB at 25 Mbps for 1080p. Real use is usually lower, because the stream does not always need the full speed.",
  },
  {
    q: "Is GeForce NOW free on Steam Deck?",
    a: "There is a free membership with ads, a basic rig and a queue when the servers are busy. You also need to own the games or play free ones. The paid plans are Performance and Ultimate, each with 100 hours a month.",
  },
  {
    q: "Why does GeForce NOW look wrong after I dock my Steam Deck?",
    a: "NVIDIA recommends restarting the GeForce NOW app whenever you switch between handheld and docked play, so the stream picks the right resolution for the screen you are using.",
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
    seo-title="GeForce NOW on Steam Deck: Install, Data Use and Fixes"
    description="Install GeForce NOW on Steam Deck with NVIDIA's app, work out the data it uses for your screen and hours, and fix the installer, controls or a blurry TV."
    heading="How to install GeForce NOW on Steam Deck"
    eyebrow="STEAM DECK GEFORCE NOW"
    published="2026-11-26"
    updated="2027-01-01"
  >
    <p class="guide-lead">
      Yes, GeForce NOW works on Steam Deck, and NVIDIA makes its own app for it. You download the installer in Desktop Mode, run it once, and GeForce NOW shows up in your Steam library next to your other non-Steam games.
      You also need fast internet: 15 Mbps on the Deck's own screen, 25 Mbps on a 1080p TV.
    </p>

    <h2>What you need</h2>
    <ul>
      <li>
        A GeForce NOW account. NVIDIA's <a href="https://www.nvidia.com/en-us/geforce-now/system-reqs/" target="_blank" rel="noreferrer">system requirements</a> list Steam Deck among the handhelds the app can be
        downloaded on.
      </li>
      <li>At least 15 Mbps for HD at up to 60 FPS, or 25 Mbps for 1080p at 60 FPS, and under 80 ms of latency to an NVIDIA data center.</li>
      <li>A wired connection or a 5 GHz Wi-Fi router, which NVIDIA recommends. On the Deck, wired means a dock or USB-C adapter with Ethernet.</li>
    </ul>
    <p>
      A free membership is enough to try it, with ads and a queue before you play. Streaming at 1440p, or at 90 or 120 FPS, needs the Ultimate membership. Both paid plans, Performance and Ultimate, include 100 hours a
      month, and up to 15 unused hours move to the next month (<a href="https://www.nvidia.com/en-us/geforce-now/faq/" target="_blank" rel="noreferrer">NVIDIA's FAQ</a>, read on 1 January 2027).
    </p>

    <h2 id="data">How much data does GeForce NOW use?</h2>
    <p>Pick your screen and enter your numbers:</p>
    <GuideStreamData />
    <p>
      The result is an upper limit. It assumes the stream uses the full speed NVIDIA asks for, all the time. Real use is usually lower, because calm scenes need less data. On a phone hotspot, look at this number before
      you start: one hour on the Deck's own screen can use up to 6.75 GB.
    </p>

    <h2>Download and install the GeForce NOW app</h2>
    <p>
      These steps follow NVIDIA's support article
      <a href="https://nvidia.custhelp.com/app/answers/detail/a_id/5337" target="_blank" rel="noreferrer">How do I install GeForce NOW on Steam Deck?</a>
    </p>
    <ol class="guide-steps">
      <li>Press STEAM, open <strong>Power</strong> and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the controls.</li>
      <li>
        Open <a href="https://www.nvidia.com/en-us/geforce-now/download/" target="_blank" rel="noreferrer">NVIDIA's download page</a> (gfn.link/download) in a browser on the Deck and download the Steam Deck installer.
      </li>
      <li>Open the file manager, go to <strong>Downloads</strong>, double-click <code>GeForceNOWSetup.bin</code>, choose <strong>Execute</strong> and follow the installer.</li>
      <li>Double-click <strong>Return to Gaming Mode</strong> on the desktop.</li>
      <li>Open your library, go to <strong>Non-Steam</strong> and launch <strong>GeForce NOW</strong>.</li>
    </ol>

    <h2 id="installer">If the installer asks which application to open it with</h2>
    <p>That prompt means the file is not marked as executable yet. Close the prompt, then either:</p>
    <ol class="guide-steps">
      <li>
        In the file manager, right-click <code>GeForceNOWSetup.bin</code>, open <strong>Properties</strong>, tick <strong>Is executable</strong> on the <strong>Permissions</strong> tab, click OK and double-click the file
        again.
      </li>
      <li>Or open Konsole (see the <NuxtLink to="/guides/steam-deck-terminal">terminal guide</NuxtLink>) and run the installer from there:</li>
    </ol>
    <pre class="guide-code"><code>cd ~/Downloads
chmod +x GeForceNOWSetup.bin
./GeForceNOWSetup.bin</code></pre>
    <p>If the install still fails, NVIDIA's advice is to restart the Steam Deck and try again.</p>

    <h2>Set up the controls in Game Mode</h2>
    <p>NVIDIA's article includes a few tips for playing on the Deck:</p>
    <ul>
      <li>
        <strong>Trackpad as a mouse:</strong> while GeForce NOW is open, press STEAM, choose <strong>NVIDIA GeForce NOW</strong>, then <strong>Controller settings</strong>, and set
        <strong>Current Button Layout</strong> to <strong>Gamepad with Mouse Trackpad</strong>. Under <strong>Edit Layout</strong>, <strong>Trackpads</strong>, set the right trackpad's <strong>Click</strong> to
        <strong>Left Mouse Click</strong>.
      </li>
      <li><strong>Touch screen:</strong> tapping the screen works as a mouse click.</li>
      <li><strong>Streaming overlay:</strong> hold the Menu button (the one with three lines) while a game is streaming.</li>
      <li><strong>Esc key:</strong> press STEAM + D-pad left. The <NuxtLink to="/steam-deck-shortcuts">shortcuts cheat sheet</NuxtLink> lists the other button combos.</li>
      <li>
        <strong>External controller not working:</strong> some games accept only one gamepad. Press STEAM, open <strong>Controller settings</strong> from the GeForce NOW menu, choose <strong>Reorder Controllers</strong>
        and move the built-in controller down.
      </li>
      <li><strong>Docking:</strong> restart the GeForce NOW app when you move between handheld and docked play, so it streams at the right resolution.</li>
    </ul>
    <p>To give the GeForce NOW shortcut its own artwork in the library, see the <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink>.</p>

    <h2 id="not-working">GeForce NOW not working on Steam Deck</h2>
    <ul>
      <li><strong>The installer does not open:</strong> mark it as executable, as <a href="#installer">shown above</a>. If it still fails, restart the Deck and run it again.</li>
      <li><strong>The app is missing in Game Mode:</strong> look under <strong>Non-Steam</strong> in your library, not under your Steam games.</li>
      <li><strong>Stutter or a blurry picture:</strong> use 5 GHz Wi-Fi or a cable, and check that the speed above is really free while others are online.</li>
      <li><strong>Wrong size on the TV:</strong> close GeForce NOW and open it again after docking.</li>
      <li><strong>The second controller does nothing:</strong> move the built-in controller down under <strong>Reorder Controllers</strong>.</li>
      <li><strong>You wait in a queue:</strong> that is normal on the free membership when the servers are busy.</li>
    </ul>

    <h2>Why not just use the browser?</h2>
    <p>
      GeForce NOW also runs in a browser at play.geforcenow.com, but NVIDIA's system requirements list Chrome on Windows, macOS and Chromebook only. Chrome on SteamOS is not on that list, while the Steam Deck app is. A
      Chrome shortcut may still help if the app will not install or you want a second way in, but expect the app to be the one NVIDIA supports. Amazon Luna has no Steam Deck app, so the
      <NuxtLink to="/guides/steam-deck-amazon-luna">Amazon Luna guide</NuxtLink> uses a Chrome shortcut as the main route, and the
      <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming guide</NuxtLink> covers Microsoft's Edge setup.
    </p>

    <h2>Add play.geforcenow.com as a fallback</h2>
    <GuideSteps url="https://play.geforcenow.com" name="GeForce NOW" />

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
