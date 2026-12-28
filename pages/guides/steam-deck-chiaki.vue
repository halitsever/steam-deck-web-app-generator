<script setup lang="ts">
const faq = [
  {
    q: "Is chiaki4deck the same as chiaki-ng?",
    a: "Yes. chiaki4deck was renamed chiaki-ng in version 1.8.0, released in July 2024, according to the project's release notes. The Flathub app ID kept the old name, io.github.streetpea.Chiaki4deck, which is why searches for chiaki4deck still lead to it.",
  },
  {
    q: "Is chiaki-ng free?",
    a: "Yes. chiaki-ng is open source and Flathub lists its license as AGPL-3.0. It is a community project and is not endorsed or certified by Sony Interactive Entertainment.",
  },
  {
    q: "Does chiaki-ng work with a PS4?",
    a: "Yes. chiaki-ng is a Remote Play client for both PS4 and PS5. On a PS4, Sony also asks you to set the console as your primary PS4 before Remote Play works.",
  },
  {
    q: "Can I use chiaki-ng on Steam Deck away from home?",
    a: "Yes, through its remote connection via PSN or by forwarding ports on your router. The console has to be registered on your home network first, and chiaki-ng's docs say the experience will not be as good as at home, with more input lag the most noticeable difference.",
  },
  {
    q: "How do I end a chiaki-ng session on Steam Deck?",
    a: "Ctrl+Q closes chiaki-ng cleanly. In the default Steam Deck layout, chiaki4deck+ mic, that shortcut sits on the L5 back button. With Action on Disconnect set to Ask, chiaki-ng then asks whether to put the console to sleep.",
  },
];

const keys = [
  { what: "Create or Share button, for screenshots and clips", key: "F" },
  { what: "Stream menu, shows the current Mbps", key: "Ctrl+O" },
  { what: "PlayStation button", key: "Esc" },
  { what: "Touchpad click", key: "T" },
  { what: "Mute the microphone", key: "Ctrl+M" },
  { what: "Zoom in, cuts off the edges", key: "Ctrl+Z" },
  { what: "Stretch to fill the screen", key: "Ctrl+S" },
  { what: "End the session", key: "Ctrl+Q" },
];

const settings = [
  ["Resolution", "1080p", "720p"],
  ["FPS", "60 fps", "60 fps"],
  ["Bitrate", "Automatic (30000)", "Automatic (10000)"],
  ["Codec", "H265", "H265"],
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
    seo-title="Chiaki on Steam Deck: Setup, Best Settings and Controls"
    description="Set up chiaki-ng on Steam Deck to play your PS5 or PS4: install it, the best settings, all controls, and fixes for crackling sound, flashes and lag."
    heading="Chiaki on Steam Deck: play your PS5 with chiaki-ng"
    eyebrow="STEAM DECK CHIAKI"
    published="2026-12-01"
    updated="2026-12-28"
  >
    <p class="guide-lead">
      <a href="https://github.com/chiaki-ng/chiaki-ng" target="_blank" rel="noreferrer">chiaki-ng</a> is an open-source PlayStation Remote Play client. Games run on your PS5 or PS4, and the Steam Deck shows the picture
      and sends your button presses back. It is a native Linux app, not a website, so the generator on this site does not install it. This guide follows chiaki-ng's own
      <a href="https://chiaki-ng.github.io/chiaki-ng/setup/" target="_blank" rel="noreferrer">setup docs</a> and Sony's Remote Play help pages.
    </p>

    <p>Already installed? Go to the <a href="#settings">best settings</a>, the <a href="#controls">controls</a> or the <a href="#fixes">fixes for sound and lag</a>.</p>

    <h2>Chiaki, chiaki4deck and chiaki-ng</h2>
    <p>
      Three names point to the same family of apps. Chiaki is the original open-source Remote Play client, which chiaki-ng's docs describe as being in maintenance mode. chiaki4deck began in 2022 as a Chiaki build that
      brought Steam Deck updates to a flatpak, and its <a href="https://github.com/chiaki-ng/chiaki-ng/releases/tag/v1.8.0" target="_blank" rel="noreferrer">1.8.0 release</a> in July 2024 changed the name to chiaki-ng.
      The Flathub app ID kept the old name: it is still <code>io.github.streetpea.Chiaki4deck</code>, so a Flathub install of chiaki4deck updates to chiaki-ng like any other app.
    </p>
    <p>
      The project lists its official downloads in its README: GitHub releases, <a href="https://flathub.org/apps/io.github.streetpea.Chiaki4deck" target="_blank" rel="noreferrer">Flathub</a>, winget and a Homebrew cask.
      It also warns that other sites offering chiaki-ng downloads, such as chiaki-ng.com, are not run by the project. On a Steam Deck the Flathub version is the one to use.
    </p>

    <h2>What you need</h2>
    <ul>
      <li>A PS5 or PS4 and a PlayStation Network account. Sony's Remote Play pages say to sign in with the same account you use on the console.</li>
      <li>The Deck and the console on the same home network for the first registration.</li>
      <li>
        A good router. chiaki-ng's docs recommend connecting the console with an Ethernet cable and the Deck over Wi-Fi. Sony's
        <a href="https://www.playstation.com/en-us/support/games/playstation-remote-play-on-pc-and-mac/" target="_blank" rel="noreferrer">Remote Play page</a> recommends upload and download speeds of at least 5 Mbps, and
        at least 15 Mbps for the best experience.
      </li>
      <li>A keyboard for Desktop Mode if you have one. The docs call it highly recommended, though STEAM + X brings up the on-screen keyboard.</li>
    </ul>

    <h2>Step 1: turn on Remote Play on the console</h2>
    <p>These are the menu paths from Sony's Remote Play help page.</p>
    <p><strong>PS5</strong></p>
    <ol class="guide-steps">
      <li>Go to <strong>Settings &gt; System &gt; Remote Play</strong> and turn on <strong>Enable Remote Play</strong>.</li>
      <li>
        To start Remote Play while the console is in rest mode, go to <strong>Settings &gt; System &gt; Power Saving &gt; Features Available in Rest Mode</strong> and turn on
        <strong>Stay Connected to the Internet</strong> and <strong>Enable Turning on PS5 from Network</strong>.
      </li>
    </ol>
    <p><strong>PS4</strong></p>
    <ol class="guide-steps">
      <li>Go to <strong>Settings &gt; Remote Play Connection Settings</strong> and turn on <strong>Enable Remote Play</strong>.</li>
      <li>Go to <strong>Settings &gt; Account Management &gt; Activate as Your Primary PS4</strong> and select <strong>Activate</strong>. Sony allows this on one PS4 per account.</li>
      <li>
        For rest mode, go to <strong>Settings &gt; Power Save Settings &gt; Set Features Available in Rest Mode</strong> and turn on <strong>Stay Connected to the Internet</strong> and
        <strong>Enable Turning on PS4 from Network</strong>.
      </li>
    </ol>

    <h2>Step 2: install chiaki-ng on the Steam Deck</h2>
    <ol class="guide-steps">
      <li>Press the STEAM button, open Power and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the controls.</li>
      <li>Open the Discover Software Center, search for <strong>chiaki-ng</strong> and press Install.</li>
      <li>
        If it does not show up in Discover, the docs give this command for Konsole instead (see the <NuxtLink to="/guides/steam-deck-terminal">terminal guide</NuxtLink>):
        <pre class="guide-code"><code>flatpak install -y io.github.streetpea.Chiaki4deck</code></pre>
      </li>
    </ol>
    <p>
      If chiaki-ng opens to a blank or white window, the docs say Vulkan is usually the cause. Starting it once with <code>flatpak run io.github.streetpea.Chiaki4deck --opengl</code> switches it to OpenGL from then on.
    </p>

    <h2>Step 3: register your console</h2>
    <p>Keep the console on or in rest mode, then open chiaki-ng from the application menu. It should find the console on your network by itself.</p>
    <ol class="guide-steps">
      <li>
        chiaki-ng asks you to log in to PSN. Sign in on the page it opens, copy the address your browser lands on afterwards, paste it back into chiaki-ng and create the token. The docs note that this code expires within
        a few minutes, so do it in one go.
      </li>
      <li>Select the console, which now carries the label <strong>Automatic Registration Available</strong>, and answer yes to automatic registration. The console then shows up as registered.</li>
    </ol>
    <p>If you skip the PSN login, you can register with a PIN instead:</p>
    <ol class="guide-steps">
      <li>Select the console and choose its type. Get your PSN account ID with the <strong>PSN Login</strong> or <strong>Public Lookup</strong> button.</li>
      <li>On the console, open <strong>Settings &gt; System &gt; Remote Play &gt; Link Device</strong> on a PS5, or <strong>Settings &gt; Remote Play &gt; Add Device</strong> on a PS4, to show a code.</li>
      <li>Type that code into the <strong>Remote Play PIN</strong> field and click Register.</li>
    </ol>
    <p>
      If the console never appears in the list, open chiaki-ng's settings, go to the Consoles tab and use <strong>Register New</strong> with the console's IP address. A PS5 shows it under System &gt; System Software &gt;
      Console Information.
    </p>

    <h2>Step 4: add chiaki-ng to Game Mode</h2>
    <p>
      chiaki-ng can do this for you. Choose <strong>Create Steam Shortcut</strong> from its main menu, give the shortcut a name and click Create. The docs say this adds the artwork and, on a Steam Deck, sets the
      <strong>chiaki4deck+ mic</strong> controller layout.
    </p>
    <p>
      You can also add it by hand like any other app: in Steam, choose Add a Non-Steam Game and tick chiaki-ng. The <NuxtLink to="/guides/add-non-steam-game">non-Steam game guide</NuxtLink> walks through that. If you do,
      keep the name <strong>chiaki-ng</strong> in Steam, because the community controller layouts are matched to that name.
    </p>
    <p>Then double-click <strong>Return to Gaming Mode</strong> on the desktop and launch chiaki-ng from the Non-Steam tab of your library.</p>

    <h2 id="controls">Controls on the Steam Deck</h2>
    <p>
      If you added the shortcut by hand, open the controller settings for chiaki-ng in Game Mode, go to <strong>Community Layouts</strong> and pick <strong>chiaki4deck+ mic</strong> by gmoney23. The
      <a href="https://chiaki-ng.github.io/chiaki-ng/setup/controlling/" target="_blank" rel="noreferrer">controller docs</a> describe what it maps:
    </p>
    <ul>
      <li>The left trackpad is the PS button. The right trackpad is the DualSense touchpad: swipe for gestures, press to click.</li>
      <li>The touchscreen also works as the touchpad, and a tap on its outer edge counts as a touchpad click.</li>
      <li>The back buttons: L4 toggles mic mute, L5 ends the session, R4 zooms and R5 stretches the picture to fill the screen.</li>
      <li>Gyro aims like the right stick while your thumb rests on the right stick. Games with their own motion controls get the Deck's gyro directly.</li>
    </ul>
    <p>
      These functions also have a key. The Create button (Share on a PS4) and the stream menu are not on a button in the default layout as the docs describe it. To add one, edit the layout, pick a button you don't use
      and give it the key from this table.
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What it does</th>
          <th scope="col">Key</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="k in keys" :key="k.key">
          <td>{{ k.what }}</td>
          <td>
            <kbd>{{ k.key }}</kbd>
          </td>
        </tr>
      </tbody>
    </table>
    <p>For two keys together, add the first one, press the gear next to it, choose <strong>Add sub command</strong> and enter the second.</p>
    <p>
      Ending the session runs Ctrl+Q. With <strong>Action on Disconnect</strong> left at Ask in the settings, chiaki-ng then asks whether to put the console to sleep. A DualSense works too. For its haptics over USB and
      its adaptive triggers, the docs say to turn on the PS5 features option in chiaki-ng's settings and turn off Steam Input for the controller in Game Mode.
    </p>

    <h2 id="settings">Best chiaki-ng settings for Steam Deck</h2>
    <p>
      Open the settings with the gear at the top right and go to the Stream tab. These values are from the
      <a href="https://chiaki-ng.github.io/chiaki-ng/setup/configuration/#choosing-your-remote-play-settings" target="_blank" rel="noreferrer">docs</a>, whose author plays on a Deck with a PS5. The app keeps one set for
      home (Local) and one for outside (Remote).
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">PS5</th>
          <th scope="col">Local</th>
          <th scope="col">Remote</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in settings" :key="row[0]">
          <th scope="row">{{ row[0] }}</th>
          <td>{{ row[1] }}</td>
          <td>{{ row[2] }}</td>
        </tr>
      </tbody>
    </table>
    <ul>
      <li><strong>Deck OLED:</strong> choose H265 HDR as the codec if your PS5 is connected to an HDR TV or monitor. A Deck LCD shows that stream too, but without HDR.</li>
      <li><strong>PS4:</strong> 720p at 60 fps. A PS4 Pro can do 1080p.</li>
      <li><strong>Hardware decoder,</strong> in the Video tab: leave it on Auto.</li>
      <li><strong>PS5 features,</strong> in the General tab: turn them on, and games that support haptics play them through the Deck's trackpads.</li>
      <li><strong>One console only:</strong> turn on auto-connect, and chiaki-ng goes to it as soon as you start the app.</li>
    </ul>
    <p>
      1080p makes sense although the Deck's screen only has 800 lines, because the stream then carries more color detail. For HDR, chiaki-ng also has to run in Game Mode. To see whether it works, press the ... button and
      open the gear: with HDR on, there is a purple and blue label next to Brightness.
    </p>

    <h2 id="fixes">Fix crackling sound, flashes and lag</h2>
    <p>The docs trace choppy sound and white or green flashes mostly to the Wi-Fi connection. Try these in order and stop when it is fixed:</p>
    <ol class="guide-steps">
      <li><strong>Did a Deck OLED just wake up?</strong> Turn Wi-Fi off and on again in the Deck's settings. The docs blame the Deck's Wi-Fi driver, so an update of chiaki-ng can't fix it.</li>
      <li><strong>Check the settings above.</strong> The hardware decoder makes the biggest difference. Without it, the Deck's processor has to do the work.</li>
      <li><strong>Connect the console by cable</strong> and use the 5 GHz network for the Deck.</li>
      <li><strong>Go down to 720p.</strong> It needs a third of the bandwidth: 10,000 instead of 30,000 Kbps.</li>
      <li><strong>Only one game flashes?</strong> Turn off VSync in that game. If it has a quality and a performance mode, choose performance.</li>
      <li><strong>Go down to 30 fps.</strong> Keep this for last, because you notice it the most.</li>
    </ol>
    <p>
      <strong>The PSN login says that the connection timed out?</strong> That page belongs to Sony. The docs advise pressing Enter again every few seconds for at least 20 seconds, then reloading the page, then trying
      another browser.
    </p>

    <h2>Playing away from home</h2>
    <p>
      chiaki-ng has a remote connection via PSN that works without port forwarding. Its
      <a href="https://chiaki-ng.github.io/chiaki-ng/setup/remoteconnection/" target="_blank" rel="noreferrer">remote connection docs</a> list the requirements: up-to-date console firmware, a console you have already
      registered at home, and IPv4. On a PS4 it only works with the primary console of your PSN account. Some network types cannot be reached this way, and then the fallback is forwarding ports on your router. Either
      way, the docs warn that it will not feel as good as at home.
    </p>

    <h2>chiaki-ng or Moonlight?</h2>
    <p>
      chiaki-ng streams from a PlayStation. To stream games from a gaming PC to the Deck instead, use Moonlight with Sunshine on the PC, which the <NuxtLink to="/guides/steam-deck-moonlight">Moonlight guide</NuxtLink>
      covers. Both are native apps that you install in Desktop Mode and add to Game Mode the same way.
    </p>

    <h2>Cloud gaming and websites in Game Mode</h2>
    <p>
      For services that run in a browser, the generator on this site adds a website to Game Mode as its own shortcut. See the <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming guide</NuxtLink> and the
      <NuxtLink to="/guides/steam-deck-amazon-luna">Amazon Luna guide</NuxtLink>, or open the <NuxtLink to="/">generator</NuxtLink> and enter any URL.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
