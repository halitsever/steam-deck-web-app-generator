<script setup lang="ts">
const ISSUES = "https://github.com/ValveSoftware/SteamOS/issues";

const faq = [
  {
    q: "How do I get to Desktop Mode on Steam Deck?",
    a: "Press the STEAM button, open Power and choose Switch to Desktop. The Deck restarts the session into the KDE Plasma desktop.",
  },
  {
    q: "How do I exit Desktop Mode on Steam Deck?",
    a: "Double-click Return to Gaming Mode on the desktop. Valve's Desktop FAQ says you can also log off through the system menus to get back, and a restart boots the Deck into Gaming Mode again.",
  },
  {
    q: "What if Return to Gaming Mode is missing from the desktop?",
    a: "Open the application launcher at the left end of the taskbar and log out, or restart the Deck from the same menu. Both end the desktop session and bring back Gaming Mode.",
  },
  {
    q: "Why does my Steam Deck keep starting in Desktop Mode?",
    a: "The setting that starts the Deck in Desktop Mode is probably on. Open Steam on the desktop, go to Big Picture Mode, open Settings, turn it off and restart.",
  },
  {
    q: "How do I right-click in Steam Deck Desktop Mode?",
    a: "Press L2, or click the left trackpad. R2 or a click on the right trackpad is a normal left click, and the right trackpad moves the pointer.",
  },
  {
    q: "How do I open the keyboard in Desktop Mode?",
    a: "Press STEAM + X. It only works while Steam is running, so start Steam first if it was closed. Valve says some situations still need a physical keyboard and mouse.",
  },
  {
    q: "Will a SteamOS update delete what I install in Desktop Mode?",
    a: "Apps from the Discover Software Center are flatpaks on the writable part of the drive, which Valve says future SteamOS updates will not break. Software installed outside flatpak, for example with pacman, may be wiped by the next update.",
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
    seo-title="Steam Deck Desktop Mode: How to Exit, Switch and Right-Click"
    description="Exit Steam Deck Desktop Mode with Return to Gaming Mode or a restart. Fixes for a Deck stuck in Desktop Mode or on a black screen, and all the controls."
    heading="How to exit Desktop Mode on Steam Deck, and how to get in"
    eyebrow="STEAM DECK DESKTOP MODE"
    published="2026-11-28"
    updated="2026-12-27"
  >
    <p class="guide-lead">
      To exit Desktop Mode on Steam Deck, double-click <strong>Return to Gaming Mode</strong> on the desktop. If that shortcut is gone, log out or restart from the application launcher; the Deck comes back in Gaming Mode
      either way. Desktop Mode is the full Linux desktop under the Steam interface, where you install apps, manage files and run scripts.
    </p>

    <h2>How to exit Desktop Mode</h2>
    <p>Valve's Desktop FAQ gives two ways back, and a restart works as a third:</p>
    <ol class="guide-steps">
      <li><strong>Return to Gaming Mode.</strong> Double-click the shortcut of that name on the desktop. Move the pointer with the right trackpad and click with R2, or double-tap it on the touchscreen.</li>
      <li><strong>Log out.</strong> Open the application launcher at the left end of the taskbar and choose Log Out. Ending the desktop session drops you back into Gaming Mode.</li>
      <li><strong>Restart.</strong> Choose Restart in the same launcher. The Deck boots into Gaming Mode, unless you have set it to start in Desktop Mode.</li>
    </ol>
    <p>
      If the screen or pointer does not respond at all, hold the power button until the Deck turns off, then turn it back on. It starts in Gaming Mode. Use this only as a last resort, because unsaved work in open desktop
      apps is lost.
    </p>

    <h2 id="stuck">Steam Deck stuck in Desktop Mode, or a black screen</h2>
    <p>Pick what you see. Each fix starts with the step that changes the least.</p>
    <GuideDesktopFix />
    <p>These steps come from reports on Valve's bug tracker. We have not caused these faults on a Deck ourselves.</p>
    <ul>
      <li>
        <strong>Starts in Desktop Mode.</strong> An owner had turned the setting on as a way around another bug and had to
        <a :href="`${ISSUES}/3201`" target="_blank" rel="noreferrer">switch it off in Big Picture Mode</a> to get Game Mode back.
      </li>
      <li>
        <strong>Return to Gaming Mode fails.</strong> The shortcut and other apps stop opening with an error, and
        <a :href="`${ISSUES}/2117`" target="_blank" rel="noreferrer">only a restart helps</a>.
      </li>
      <li>
        <strong>Black screen with a pointer.</strong> Reported on
        <a :href="`${ISSUES}/3097`" target="_blank" rel="noreferrer">an LCD Deck with SteamOS 3.9.5</a>. Another user says it looks fixed in 3.11, which was still a preview on November 30, 2026.
      </li>
      <li>
        <strong>Black monitor on a dock.</strong> <a :href="`${ISSUES}/3090`" target="_blank" rel="noreferrer">Unplugging and replugging the dock</a> brings the picture back. For
        <a :href="`${ISSUES}/2976`" target="_blank" rel="noreferrer">some Sony TVs</a> it took a restart of the TV. More fixes are in the
        <NuxtLink to="/guides/steam-deck-tv">TV and dock guide</NuxtLink>.
      </li>
    </ul>
    <p>
      The previous SteamOS version is in the boot menu that opens with <strong>...</strong> and Power. The
      <NuxtLink to="/guides/steam-deck-factory-reset">reset guide</NuxtLink> shows it step by step. If the Deck does not get past the logo, see
      <NuxtLink to="/guides/steam-deck-not-turning-on">Steam Deck not turning on</NuxtLink>.
    </p>

    <h2>How to switch to Desktop Mode</h2>
    <ol class="guide-steps">
      <li>Press the <strong>STEAM</strong> button.</li>
      <li>Open <strong>Power</strong>.</li>
      <li>Choose <strong>Switch to Desktop</strong>.</li>
    </ol>
    <p>
      The Deck closes Game Mode and opens a KDE Plasma desktop. Valve's
      <a href="https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28" target="_blank" rel="noreferrer">Basic Use &amp; Troubleshooting Guide</a>
      says that in Desktop Mode the Deck works like a normal PC: you can browse the internet, install applications and run programs outside of Steam. It is still SteamOS, which is based on Arch Linux, so anything you
      install has to support that distribution.
    </p>

    <h2>How to right-click and type in Desktop Mode</h2>
    <p>Without a mouse and keyboard, the controller stands in for both. From Valve's guides:</p>
    <ul>
      <li><strong>Right trackpad</strong> moves the pointer.</li>
      <li><strong>R2</strong>, or a click on the right trackpad, is a left click.</li>
      <li><strong>L2</strong>, or a click on the left trackpad, is a right click.</li>
      <li><strong>STEAM + X</strong> opens the on-screen keyboard, but only while Steam is running. If it does not appear, see the <NuxtLink to="/guides/steam-deck-keyboard">keyboard guide</NuxtLink>.</li>
    </ul>
    <p>
      Valve's
      <a href="https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C" target="_blank" rel="noreferrer">Steam Deck Desktop FAQ</a>
      says the desktop keyboard is still being improved and that you may need to plug in a physical keyboard and mouse now and then. A Bluetooth keyboard pairs from Settings, Bluetooth. The same FAQ says desktop apps and
      games get the Deck's controls when Steam is running, so leave Steam open while you work. Every combo is on the
      <NuxtLink to="/steam-deck-shortcuts">Steam Deck shortcuts cheat sheet</NuxtLink>.
    </p>

    <h2>Installing apps in Desktop Mode</h2>
    <p>
      The desktop comes with the <strong>Discover Software Center</strong> on the taskbar. Search for an app and press Install. Discover installs apps as flatpaks onto the writable part of the drive, which Valve says
      keeps them safe from future SteamOS updates. That is how you get a browser such as Google Chrome, a music app or a chat client; see
      <NuxtLink to="/guides/install-chrome-steam-deck">installing Chrome on Steam Deck</NuxtLink> for a full example.
    </p>
    <p>
      If you know the Linux command line, you can run <code>flatpak</code> commands in Konsole instead; the <NuxtLink to="/guides/steam-deck-terminal">terminal guide</NuxtLink> shows how to open it. Valve warns against
      going further than flatpak: software installed another way, for example with pacman, may be wiped by the next update, and making the system image writable with <code>sudo steamos-readonly disable</code> is only for
      people who know what they are doing.
    </p>

    <h2>Using sudo in Desktop Mode</h2>
    <p>
      The default <code>deck</code> user has no password, so <code>sudo</code> does not work out of the box. Valve's FAQ says to open a terminal and set one with <code>passwd</code>. The
      <NuxtLink to="/guides/steam-deck-sudo-password">Steam Deck sudo password guide</NuxtLink> walks through it, including what to do if you forget it. Most everyday tasks, including installing apps from Discover and
      running this generator's script, do not need sudo at all.
    </p>

    <h2>Bringing desktop apps into Game Mode</h2>
    <p>Anything you install on the desktop can launch from Game Mode once it is in your Steam library:</p>
    <ol class="guide-steps">
      <li>Open the Steam client on the desktop.</li>
      <li>Click <strong>Add a Game</strong> in the lower left corner, then <strong>Add a Non-Steam Game</strong>.</li>
      <li>Tick the app and click <strong>Add Selected Programs</strong>.</li>
      <li>Return to Gaming Mode. The app is in your library under <strong>Non-Steam</strong>.</li>
    </ol>
    <p>
      Valve also says you can run such an app at the same time as a game: press STEAM, go to your library, launch the other app, and switch between the two from the left-hand menu. The
      <NuxtLink to="/guides/add-non-steam-game">non-Steam game guide</NuxtLink> has more on how those shortcuts behave.
    </p>

    <h2>Adding a website instead of an app</h2>
    <p>
      A website is not a program, so it does not appear in the Add a Non-Steam Game list. This generator fills that gap: it writes a small launcher that opens one site full screen in Chrome and adds it to Steam. You run
      it once, in Desktop Mode, in Konsole:
    </p>
    <GuideSteps url="https://www.youtube.com" name="YouTube" />

    <h2>If something breaks after a desktop session</h2>
    <p>
      Valve's troubleshooting guide asks you to exit or disable any third-party applications installed through Desktop Mode and test again before anything else. If the Deck is in a bad state, its
      <a href="https://help.steampowered.com/en/faqs/view/1B71-EDF2-EB6D-2BB3" target="_blank" rel="noreferrer">SteamOS recovery page</a>
      lists the options, from rolling back to the previous OS version while keeping your data to a full <NuxtLink to="/guides/steam-deck-factory-reset">factory reset</NuxtLink>.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
