<script setup lang="ts">
const faq = [
  {
    q: "Can you play Xbox Game Pass on Steam Deck?",
    a: "Yes, in two ways. Essential, Premium and Ultimate include monthly cloud hours, which you stream in Microsoft Edge from Game Mode. PC Game Pass has no cloud hours, but supported PC games can be downloaded and run on the Deck with Nexus Launcher, an unofficial open-source launcher. Microsoft has no Game Pass app for SteamOS.",
  },
  {
    q: "Can you play Xbox Cloud Gaming on Steam Deck?",
    a: "Yes. Xbox Cloud Gaming for Steam Deck runs in a web browser at xbox.com/play, and Microsoft publishes a Steam Deck setup that uses Microsoft Edge in kiosk mode as a non-Steam game, so it opens from Game Mode like any other game.",
  },
  {
    q: "Is there an Xbox app for Steam Deck?",
    a: "No. There is no Xbox Cloud Gaming app for SteamOS. You play through a browser: Microsoft's guide uses Edge, installed from Discover in Desktop Mode and added to Steam.",
  },
  {
    q: "Do I need Game Pass for Xbox Cloud Gaming on Steam Deck?",
    a: "You need cloud playtime. Xbox Game Pass Essential includes 5 hours a month, Premium 10 and Ultimate 15. PC Game Pass includes none. Hours can also be bought without a subscription, or, in select regions, you can play for free with ads and session limits. The game itself has to be cloud-playable through Game Pass, a purchase or free-to-play access.",
  },
  {
    q: "Does PC Game Pass work on Steam Deck?",
    a: "Not officially. The Xbox PC app needs Windows, and PC Game Pass does not include cloud gaming. Nexus Launcher (formerly Xodus Nexus) can download and run supported PC Game Pass titles on SteamOS, but not every game works, and neither Microsoft nor Valve supports it.",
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
    seo-title="Xbox Cloud Gaming and Game Pass on Steam Deck: Setup"
    description="Play Xbox Game Pass on Steam Deck: stream with Xbox Cloud Gaming in Edge, step by step, or install PC Game Pass games locally. Hours and limits per plan."
    heading="Xbox Cloud Gaming and Game Pass on Steam Deck"
    eyebrow="STEAM DECK XBOX CLOUD GAMING"
    published="2026-11-26"
    updated="2026-12-25"
  >
    <p class="guide-lead">
      You can play Xbox games on Steam Deck, but there is no Xbox or Game Pass app for SteamOS. Most people stream: Microsoft documents a setup where Edge opens xbox.com/play full screen as a non-Steam game, and you
      launch it from Game Mode like anything else in your library. Since October 2026 there is also an unofficial launcher that downloads PC Game Pass games to the Deck. This page covers both, plus streaming from your
      own console.
    </p>

    <h2>Three ways to play Xbox games on Steam Deck</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Way</th>
          <th scope="col">What you need</th>
          <th scope="col">Good to know</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><a href="#cloud">Cloud gaming in Edge</a></th>
          <td>Game Pass Essential, Premium or Ultimate, or bought cloud hours</td>
          <td>Nothing to download, documented by Microsoft. Needs a fast connection.</td>
        </tr>
        <tr>
          <th scope="row"><a href="#pc-game-pass">PC games on the Deck</a></th>
          <td>A Game Pass plan that has the PC game, or a PC game you bought in the Microsoft Store</td>
          <td>Uses no cloud hours. Unofficial, and only some games run.</td>
        </tr>
        <tr>
          <th scope="row"><a href="#console">Your own console</a></th>
          <td>An Xbox One or Xbox Series X|S at home</td>
          <td>Plays what is installed on the console, through the Greenlight app.</td>
        </tr>
      </tbody>
    </table>

    <h2>Which Game Pass plans work on Steam Deck</h2>
    <p>
      Since November 2026, cloud gaming is a set number of hours each month instead of unlimited play. These are the numbers on Xbox's
      <a href="https://www.xbox.com/en-US/xbox-game-pass" target="_blank" rel="noreferrer">Game Pass page</a> on December 25, 2026:
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Plan</th>
          <th scope="col">Cloud hours a month</th>
          <th scope="col">On the Deck</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Essential</th>
          <td>5</td>
          <td>Stream in Edge, or run the plan's PC games locally</td>
        </tr>
        <tr>
          <th scope="row">Premium</th>
          <td>10</td>
          <td>Stream in Edge, or run the plan's PC games locally</td>
        </tr>
        <tr>
          <th scope="row">Ultimate</th>
          <td>15</td>
          <td>Stream in Edge, or run the plan's PC games locally</td>
        </tr>
        <tr>
          <th scope="row">PC Game Pass</th>
          <td>None</td>
          <td>Local PC games only</td>
        </tr>
      </tbody>
    </table>
    <p>
      When the hours run out you can buy more in the Xbox Store. Xbox explains the change in its
      <a href="https://news.xbox.com/en-us/2026/09/03/xbox-cloud-gaming-changes/" target="_blank" rel="noreferrer">announcement from September</a>.
    </p>

    <h2 id="cloud">What you need for cloud gaming</h2>
    <ul>
      <li>
        <strong>Cloud playtime.</strong> Your plan's monthly hours from the table above. You can also buy hours without a subscription, or, in select regions, stream eligible games for free with ads and session limits.
        See Xbox's <a href="https://www.xbox.com/en-US/cloud-gaming" target="_blank" rel="noreferrer">cloud gaming page</a> for the current terms.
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

    <h2 id="pc-game-pass">Install PC Game Pass games on Steam Deck</h2>
    <p>
      Nexus Launcher, first released as Xodus Nexus, is an open-source launcher for Microsoft Store PC games on Linux. It signs in to your Microsoft account, downloads games you own or can play through a subscription,
      and runs them with its own Proton-based runtime. It is not made or supported by Microsoft or Valve, and Xodus, the project it builds on, tells people to use it at their own risk.
    </p>
    <ol class="guide-steps">
      <li>Switch to <strong>Desktop Mode</strong>. You need a web browser there for the Microsoft sign-in.</li>
      <li>
        Download <code>Nexus-x86_64.AppImage</code> from the project's <a href="https://github.com/domsvoboda/nexus-launcher/releases" target="_blank" rel="noreferrer">GitHub releases</a>. Avoid copies from other sites,
        because this app handles your Microsoft account.
      </li>
      <li>Open <strong>Konsole</strong> and make the file runnable, then start it:</li>
    </ol>
    <pre class="guide-code"><code>chmod +x ~/Downloads/Nexus-x86_64.AppImage
~/Downloads/Nexus-x86_64.AppImage</code></pre>
    <ol class="guide-steps" start="4">
      <li>Choose a folder for your games and sign in with Microsoft.</li>
      <li>Open <strong>Settings</strong> and install <strong>Standard Runtime</strong>. Games do not start without it.</li>
      <li>Find a game in <strong>My Library</strong> or <strong>Store</strong> and choose <strong>Install</strong>.</li>
      <li>Use <strong>Add to Steam</strong> on the installed game, so it shows up in Game Mode.</li>
    </ol>
    <p>
      A finished download does not mean the game will run. Look it up in the project's
      <a href="https://github.com/domsvoboda/nexus-launcher/wiki/Compatibility" target="_blank" rel="noreferrer">compatibility reports</a> first, above all if it is an online game with anti-cheat. If a game you can play
      shows a license error, set your own country under <strong>Settings</strong>, <strong>Advanced</strong>, <strong>Store region</strong>. For anything that will not run, cloud gaming is the fallback.
    </p>

    <h2 id="console">Stream from your own Xbox</h2>
    <p>
      Greenlight is an open-source client for Xbox remote play and cloud gaming, and its developers list the Steam Deck as supported, with some small bugs. Install <strong>Greenlight</strong> from
      <strong>Discover</strong> (it is <a href="https://flathub.org/apps/io.github.unknownskl.greenlight" target="_blank" rel="noreferrer">on Flathub</a>), add it to Steam, and sign in with the account you use on the
      console. To get an Xbox button, map one of the Deck's back buttons to the <strong>N</strong> key. Greenlight is not a Microsoft product either.
    </p>
    <p>
      To hold a separate pad instead of the Deck, <NuxtLink to="/guides/steam-deck-controller">pair an Xbox controller with the Steam Deck</NuxtLink>. If your console is a PlayStation,
      <NuxtLink to="/guides/steam-deck-chiaki">chiaki-ng streams a PS5 or PS4</NuxtLink> in the same way.
    </p>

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
