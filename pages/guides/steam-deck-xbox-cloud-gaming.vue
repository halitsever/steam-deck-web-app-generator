<script setup lang="ts">
const faq = [
  {
    q: "Can you play Xbox Cloud Gaming on Steam Deck?",
    a: "Yes. Xbox Cloud Gaming runs in a web browser at xbox.com/play, and Microsoft publishes a Steam Deck setup that uses Microsoft Edge in kiosk mode as a non-Steam game, so it opens from Game Mode like any other game.",
  },
  {
    q: "Is there an Xbox app for Steam Deck?",
    a: "No. There is no Xbox Cloud Gaming app for SteamOS. You play through a browser: Microsoft's guide uses Edge, installed from Discover in Desktop Mode and added to Steam.",
  },
  {
    q: "Do I need Game Pass for Xbox Cloud Gaming on Steam Deck?",
    a: "You need cloud playtime. It comes with Xbox Game Pass Essential, Premium and Ultimate as monthly hours, can be bought as hours without a subscription, or, in select regions, used for free with ads and session limits. The game itself has to be cloud-playable through Game Pass, a purchase or free-to-play access.",
  },
  {
    q: "What internet speed does Xbox Cloud Gaming need on Steam Deck?",
    a: "Xbox recommends at least 20 Mbps, and a wired connection or 5 GHz Wi-Fi. On the Deck, wired means a dock or USB-C adapter with Ethernet. If your router broadcasts both bands, make sure the Deck joins the 5 GHz one.",
  },
  {
    q: "Why do the Steam Deck buttons not work in Xbox Cloud Gaming?",
    a: "Edge cannot see the Deck's controls until you give it access with flatpak --user override --filesystem=/run/udev:ro com.microsoft.Edge in Konsole. Also check that the shortcut uses the Gamepad with Mouse Trackpad controller layout.",
  },
  {
    q: "Should I use Edge or Chrome for Xbox Cloud Gaming on Steam Deck?",
    a: "Edge, if Xbox games are the main reason. It is the browser Microsoft documents for the Deck, with launch options sized for its screen. A Chrome shortcut is quicker if Chrome is already installed, but Microsoft's supported browser list does not include Linux, so the Edge setup is the one to fall back on.",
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
    seo-title="Xbox Cloud Gaming on Steam Deck: How to Set It Up in Edge"
    description="Set up Xbox Cloud Gaming on Steam Deck with Microsoft Edge: install it, give it controller access, add the launch options, and see what playtime you need."
    heading="How to play Xbox Cloud Gaming on Steam Deck"
    eyebrow="STEAM DECK XBOX CLOUD GAMING"
    published="2026-11-26"
    updated="2026-12-10"
  >
    <p class="guide-lead">
      Yes, Xbox Cloud Gaming works on Steam Deck, but there is no SteamOS app for it. You play in a browser at xbox.com/play. Microsoft documents a Steam Deck setup built on Microsoft Edge: Edge opens xbox.com/play full
      screen as a non-Steam game, and you launch it from Game Mode like anything else in your library. This page walks through that setup and a quicker Chrome option.
    </p>

    <h2>What you need</h2>
    <ul>
      <li>
        <strong>Cloud playtime.</strong> Xbox Game Pass Essential, Premium and Ultimate include a set number of cloud hours each month. You can also buy hours without a subscription, or, in select regions, stream
        eligible games for free with ads and session limits. See Xbox's <a href="https://www.xbox.com/en-US/cloud-gaming" target="_blank" rel="noreferrer">cloud gaming page</a> for the current terms.
      </li>
      <li><strong>A cloud-playable game:</strong> one from your Game Pass plan, a supported game you own, or a free-to-play game. Browse what is available at xbox.com/play.</li>
      <li><strong>A fast, steady connection.</strong> Xbox recommends at least 20 Mbps, over a wired connection or 5 GHz Wi-Fi. On the Deck, wired means a dock or USB-C adapter with Ethernet.</li>
    </ul>
    <p>
      Picture quality depends on your plan. Ultimate streams supported games at up to 1440p, while Essential, Premium, purchased hours and free play top out at 1080p. Either is more than the Steam Deck LCD's 1280 x 800
      screen needs, so the difference shows mostly when the Deck is docked to a monitor.
    </p>

    <h2>Set up Xbox Cloud Gaming in Microsoft Edge</h2>
    <p>
      These steps follow Microsoft's article
      <a href="https://support.microsoft.com/en-us/edge/xbox-cloud-gaming-in-microsoft-edge-with-steam-deck" target="_blank" rel="noreferrer">Xbox Cloud Gaming in Microsoft Edge with Steam Deck</a>. Microsoft suggests
      connecting a mouse and keyboard for the setup; otherwise press STEAM + X for the on-screen keyboard and use the trackpads or touch screen.
    </p>
    <ol class="guide-steps">
      <li>Press STEAM, open <strong>Power</strong> and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the controls.</li>
      <li>Open <strong>Discover</strong>, go to <strong>Applications</strong>, <strong>Internet</strong>, <strong>Web Browsers</strong>, and install <strong>Microsoft Edge</strong>.</li>
      <li>
        Open the <strong>Application Launcher</strong>, go to <strong>Internet</strong>, right-click <strong>Microsoft Edge</strong> and choose <strong>Add to Steam</strong>. Tick Edge in the list and click
        <strong>Add Selected Programs</strong>.
      </li>
      <li>
        Open <strong>Konsole</strong> from <strong>Application Launcher</strong>, <strong>System</strong> (the <NuxtLink to="/guides/steam-deck-terminal">terminal guide</NuxtLink> shows where it is) and give Edge access
        to the Deck's controls:
      </li>
    </ol>
    <pre class="guide-code"><code>flatpak --user override --filesystem=/run/udev:ro com.microsoft.Edge</code></pre>
    <ol class="guide-steps" start="5">
      <li>Type <code>exit</code> to close Konsole, then open Steam from the desktop.</li>
      <li>In the <strong>Library</strong>, right-click <strong>Microsoft Edge</strong> and open <strong>Properties</strong>. Rename the shortcut to <strong>Xbox Cloud Gaming</strong>.</li>
      <li>In <strong>Launch Options</strong>, add this after the <code>@@u @@</code> that is already there:</li>
    </ol>
    <pre class="guide-code"><code>--window-size=1024,640 --force-device-scale-factor=1.25 --device-scale-factor=1.25 --kiosk "https://www.xbox.com/play"</code></pre>
    <ol class="guide-steps" start="8">
      <li>
        Right-click the shortcut again, choose <strong>Manage</strong>, <strong>Controller layout</strong>, then <strong>Browse Configs</strong>. Under <strong>Templates</strong>, pick
        <strong>Gamepad with Mouse Trackpad</strong> and apply it.
      </li>
      <li>Double-click <strong>Return to Gaming Mode</strong> on the desktop, open your library, go to <strong>Non-Steam</strong> and launch <strong>Xbox Cloud Gaming</strong>.</li>
    </ol>
    <p>
      Sign in with your Microsoft account the first time it opens. The <code>--kiosk</code> flag hides the address bar and tabs, so press STEAM and choose <strong>Exit Game</strong> to close it. Microsoft notes that the
      Edge package on Flathub is maintained by the community and that it does not officially support Edge on SteamOS, so treat this as a well-documented workaround, not a supported platform.
    </p>

    <h2>Give the shortcut proper artwork</h2>
    <p>
      A new shortcut shows up as a blank tile. Microsoft's article links to official Xbox Cloud Gaming artwork (icon, banner and capsule) and explains where each file goes in the desktop Steam client. The
      <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink> covers a faster way to fill in artwork for every non-Steam shortcut at once.
    </p>

    <h2>If something does not work</h2>
    <ul>
      <li>
        <strong>Buttons do nothing in the game:</strong> the udev override above is missing or was typed with a mistake. Run it again in Konsole, and check it with
        <code>flatpak --user override --show com.microsoft.Edge</code>. Then make sure the controller layout is Gamepad with Mouse Trackpad.
      </li>
      <li><strong>The page is tiny or cut off:</strong> the window size and scale flags in the launch options are missing. Copy the whole line again, after <code>@@u @@</code>.</li>
      <li><strong>Edge opens a normal browser window:</strong> the <code>--kiosk "https://www.xbox.com/play"</code> part is missing from the launch options.</li>
      <li><strong>The stream stutters or drops to low quality:</strong> move closer to the router, switch the Deck to the 5 GHz band, or dock it with Ethernet. Xbox's 20 Mbps figure is a minimum for a stable stream.</li>
      <li><strong>You need to type:</strong> press STEAM + X for the on-screen keyboard. The <NuxtLink to="/steam-deck-shortcuts">shortcuts cheat sheet</NuxtLink> lists the other button combos.</li>
    </ul>

    <h2>The quick route: a Chrome shortcut</h2>
    <p>
      If Chrome is already on your Deck and you would rather not install a second browser, the generator can add xbox.com/play to Game Mode as its own non-Steam game. Keep in mind that Microsoft's
      <a href="https://support.xbox.com/help/games-apps/cloud-gaming/supported_browsers" target="_blank" rel="noreferrer">list of supported browsers</a>
      covers Windows, macOS, ChromeOS, Android, iOS and iPadOS but not Linux, so Chrome on SteamOS is outside what Microsoft supports. If the game does not react to the Deck's buttons, switch to the Edge setup above. The
      <NuxtLink to="/guides/steam-deck-amazon-luna">Amazon Luna guide</NuxtLink> uses the same kind of shortcut for luna.amazon.com. For NVIDIA's service there is a native app instead: the
      <NuxtLink to="/guides/steam-deck-geforce-now">GeForce NOW guide</NuxtLink> covers its Steam Deck installer.
    </p>
    <GuideSteps url="https://www.xbox.com/play" name="Xbox Cloud Gaming" />

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
