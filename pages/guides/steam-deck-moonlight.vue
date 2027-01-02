<script setup lang="ts">
const faq = [
  {
    q: "Is Moonlight free?",
    a: "Yes. Moonlight is open source under the GPL v3 license, and so is Sunshine. Sunshine's docs list one optional paid part, a Windows driver that adds more virtual controller types, but the free setup includes Xbox 360 and DualShock 4 controller emulation.",
  },
  {
    q: "Do I need an NVIDIA graphics card for Moonlight?",
    a: "Not with Sunshine. Moonlight's setup guide lists any modern AMD, NVIDIA or Intel GPU for a Sunshine host, on Windows 10 or 11, Linux, or macOS 12 and newer (experimental).",
  },
  {
    q: "Can I use Moonlight on Steam Deck away from home?",
    a: "Yes. Moonlight's guide recommends pairing on your home network first. After that, Sunshine's UPnP option can forward the ports, or you can connect the Deck and the PC through Tailscale or ZeroTier.",
  },
  {
    q: "How do I quit a Moonlight stream on Steam Deck?",
    a: "Hold Start, Select, L1 and R1 together, which on the Deck are the Menu button, the View button and the two bumpers. With a keyboard, Ctrl+Alt+Shift+Q ends the stream and, per Moonlight's guide, leaves the game running on the PC.",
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
    seo-title="Moonlight on Steam Deck: Setup, Best Settings and Fixes"
    description="Set up Moonlight and Sunshine on Steam Deck, pick the best settings for LCD and OLED, and fix a black screen, black bars, stutter and double input."
    heading="Moonlight on Steam Deck: how to set it up and which settings to use"
    eyebrow="STEAM DECK MOONLIGHT"
    published="2026-11-30"
    updated="2027-01-02"
  >
    <p class="guide-lead">
      <a href="https://moonlight-stream.org/" target="_blank" rel="noreferrer">Moonlight</a> is an open-source app that streams games from your PC to another device. The PC runs a host app such as Sunshine, and the Steam
      Deck runs Moonlight. Games run on the PC's hardware and you play them on the Deck. Below are the setup steps, the settings that fit the Deck's screen, and fixes for the problems Steam Deck owners report most.
    </p>

    <h2>What you need</h2>
    <ul>
      <li>
        A gaming PC with Sunshine. Moonlight's
        <a href="https://github.com/moonlight-stream/moonlight-docs/wiki/Setup-Guide" target="_blank" rel="noreferrer">setup guide</a>
        lists any modern GPU from AMD, NVIDIA or Intel, and Windows 10 or 11, Linux (Debian 11, Ubuntu 22.04, Fedora 38 and newer) or macOS 12 and newer, which is experimental.
      </li>
      <li>A Steam Deck on the same network as the PC, at least for the first pairing.</li>
      <li>A good network. The guide strongly recommends 5 GHz Wi-Fi 5 or Wi-Fi 6 for the client, and highly recommends a wired connection between the PC and the router.</li>
    </ul>

    <h2>Step 1: set up Sunshine on your PC</h2>
    <ol class="guide-steps">
      <li>
        Install the latest Sunshine for your system from the
        <a href="https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2getting__started.html" target="_blank" rel="noreferrer">Sunshine getting started page</a>. Moonlight's guide notes that the PC may need a
        reboot after installation, also for controller emulation to work.
      </li>
      <li>
        Start Sunshine. Its web interface opens in your browser, or you can open <code>https://localhost:47990</code> yourself. The browser warns that the page is not secure because Sunshine uses a self-signed
        certificate. You can ignore that warning.
      </li>
      <li>The first time, Sunshine asks you to create a username and password. Keep them safe: anyone with access to this page can add new devices that stream from your PC.</li>
    </ol>
    <p>
      Sunshine comes with a <strong>Desktop</strong> entry, which streams your whole screen, and a <strong>Steam Big Picture</strong> entry. Other games and programs can be added on the Applications page of the web
      interface.
    </p>

    <h2>Step 2: install Moonlight on the Steam Deck</h2>
    <ol class="guide-steps">
      <li>Press the STEAM button, open Power and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the controls.</li>
      <li>
        Open the Discover Software Center and search for <strong>Moonlight</strong>. Press STEAM + X if you need the on-screen keyboard. Pick Moonlight from the Moonlight Game Streaming Team, which is
        <a href="https://flathub.org/apps/com.moonlight_stream.Moonlight" target="_blank" rel="noreferrer">com.moonlight_stream.Moonlight on Flathub</a>, and press Install.
      </li>
    </ol>

    <h2>Step 3: add Moonlight to Game Mode</h2>
    <p>Moonlight is not a Steam app, so it only shows up in Game Mode once you add it as a non-Steam game. Valve's steps for that, still in Desktop Mode:</p>
    <ol class="guide-steps">
      <li>Open Steam from the desktop.</li>
      <li>Click <strong>Add a Game</strong> in the lower left corner, then <strong>Add a Non-Steam Game</strong>.</li>
      <li>Tick <strong>Moonlight</strong> in the list and click <strong>Add Selected Programs</strong>.</li>
    </ol>
    <p>The <NuxtLink to="/guides/add-non-steam-game">non-Steam game guide</NuxtLink> has more on this, including what to do when a program is not in the list.</p>

    <h2>Step 4: pair the Deck with your PC</h2>
    <ol class="guide-steps">
      <li>Start Moonlight on the Deck. Your PC usually appears in the list after a few seconds. If it does not, or you are pairing over the internet, add it by its IP address.</li>
      <li>Select the PC. Moonlight shows a PIN.</li>
      <li>On the PC, Sunshine shows a pairing notification that takes you to its PIN page. Type the PIN from the Deck there and submit it.</li>
      <li>The PC is now paired. Select it to see its apps, then pick <strong>Desktop</strong> or a game to start streaming.</li>
    </ol>
    <h2>Step 5: play from Game Mode</h2>
    <ol class="guide-steps">
      <li>Double-click <strong>Return to Gaming Mode</strong> on the desktop.</li>
      <li>Open your Library, go to the <strong>Non-Steam</strong> tab and launch Moonlight.</li>
      <li>Choose your PC and the app or game to stream. Resolution, frame rate and bitrate are in Moonlight's settings.</li>
      <li>
        To end the stream, hold Start, Select, L1 and R1 together, which on the Deck are the Menu button, the View button and both bumpers. With a keyboard, Ctrl+Alt+Shift+Q ends the stream and leaves the game running on
        the PC.
      </li>
    </ol>

    <h2>Best Moonlight settings for Steam Deck</h2>
    <p>Moonlight's settings open from the gear icon on its main screen. These values fit the Deck's own screen. A TV or monitor on a dock needs its own resolution instead.</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Setting</th>
          <th scope="col">Start with</th>
          <th scope="col">Why</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Resolution</th>
          <td>Native (1280x800)</td>
          <td>The Deck's screen is 16:10. A 720p or 1080p stream is 16:9 and leaves black bars at the top and bottom.</td>
        </tr>
        <tr>
          <th scope="row">FPS</th>
          <td>60 on the LCD model, 90 on the OLED</td>
          <td>That is each screen's refresh rate. Enter 90 as a custom frame rate if it is not in the list.</td>
        </tr>
        <tr>
          <th scope="row">Video bitrate</th>
          <td>The default</td>
          <td>Lower it when the picture stutters or breaks up. Raise it when the network has room and dark scenes look blocky.</td>
        </tr>
        <tr>
          <th scope="row">V-Sync and frame pacing</th>
          <td>On</td>
          <td>Smoother picture, slightly more delay. Turn both off to compare if a fast game feels late.</td>
        </tr>
        <tr>
          <th scope="row">Video codec and decoder</th>
          <td>Automatic</td>
          <td>Moonlight recommends this for both. Change them only while testing a problem.</td>
        </tr>
        <tr>
          <th scope="row">HDR</th>
          <td>On for the OLED with an HDR game, else off</td>
          <td>The LCD screen has no HDR. The PC also needs an HDR display, or an adapter that acts like one.</td>
        </tr>
      </tbody>
    </table>
    <p>Set the PC or the game to 1280x800 too. If its monitor is 16:9 and stays that way, the bars come back inside the stream.</p>

    <h2>Moonlight problems on Steam Deck and how to fix them</h2>

    <h3>Black screen after the stream starts</h3>
    <p>
      Check that the PC's monitor is on and connected to its graphics card. Without a monitor, Moonlight's
      <a href="https://github.com/moonlight-stream/moonlight-docs/wiki/Troubleshooting#no-video-black-screen" target="_blank" rel="noreferrer">troubleshooting page</a> suggests a headless HDMI dongle. If one game stays
      black, stream <strong>Desktop</strong> and start the game from there. If Moonlight says it received no video from the host, try another Wi-Fi band or a wired dock: in
      <a href="https://github.com/moonlight-stream/moonlight-qt/issues/818" target="_blank" rel="noreferrer">one Steam Deck report</a> the same setup worked over Ethernet and 2.4 GHz but not on that router's 5 GHz
      network.
    </p>

    <h3>Black bars on all sides or a blurry picture</h3>
    <p>
      Look at <strong>Maximum Game Resolution</strong> in the Display section of the Deck's settings and set it back to <strong>Default</strong>. People often raise it for a TV, and it then breaks Moonlight's scaling on
      the Deck's own screen. The sign, from <a href="https://github.com/moonlight-stream/moonlight-qt/issues/1405" target="_blank" rel="noreferrer">the report that found it</a>: Moonlight's resolution list no longer
      shows the Native (1280x800) entry.
    </p>

    <h3>Stutter that starts after a few minutes</h3>
    <p>
      Several OLED owners <a href="https://github.com/moonlight-stream/moonlight-qt/issues/1152" target="_blank" rel="noreferrer">describe the same thing</a>: the stream turns choppy after about ten minutes and is fine
      again once they open the Steam menu, go to the Wi-Fi settings and return to the game. There is no fix from Moonlight for it yet. For stutter from the first second, use 5 GHz Wi-Fi, wire the PC to the router and
      lower the bitrate.
    </p>

    <h3>Double input: every button counts twice</h3>
    <p>
      This happens when the PC's own Steam also translates the streamed controller, so a stick moves the mouse and the character together. On the PC, open Steam, then Settings, then Controller, and turn off the Xbox
      controller support options. That <a href="https://github.com/moonlight-stream/moonlight-qt/issues/936" target="_blank" rel="noreferrer">solved it</a> for the person who reported it.
    </p>

    <h3>Controller not working in the game</h3>
    <p>
      If the controller works in Steam on the PC but not in the game, Sunshine's
      <a href="https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2troubleshooting.html" target="_blank" rel="noreferrer">troubleshooting page</a> suggests changing those same Xbox and PlayStation options, and
      unplugging other controllers from the PC so the Deck becomes the first one. A reboot after installing Sunshine is needed for controller emulation on some PCs. On the Deck, use a gamepad layout for the Moonlight
      shortcut, not a keyboard and mouse one.
    </p>

    <h3>Touchscreen taps land in the wrong place</h3>
    <p>
      In Game Mode the Flatpak version can send every tap to the bottom right corner. The bug is <a href="https://github.com/moonlight-stream/moonlight-qt/issues/1199" target="_blank" rel="noreferrer">still open</a>.
      People there report that touch works when Moonlight runs in Desktop Mode.
    </p>

    <h2>Launch one PC game straight from your library</h2>
    <p>
      Moonlight also has a command line: <code>stream &lt;host&gt; "&lt;app&gt;"</code> opens a stream of one app on one PC. You can put that in its own non-Steam shortcut, so a PC game gets a tile in the Deck's library
      and starts without the Moonlight menus. In Desktop Mode:
    </p>
    <ol class="guide-steps">
      <li>Add another non-Steam game in Steam. Any program from the list will do, because you change it next.</li>
      <li>In your library, right-click the new shortcut and open <strong>Properties</strong>.</li>
      <li>Set <strong>Target</strong> to <code>/usr/bin/flatpak</code>.</li>
      <li>
        Set <strong>Launch Options</strong> to the following, with your PC's name as Moonlight lists it and the app's name as Sunshine lists it:
        <pre class="guide-code"><code>run com.moonlight_stream.Moonlight stream MyPC "Desktop"</code></pre>
      </li>
      <li>Rename the shortcut after the game. For a cover image, see the <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink>.</li>
    </ol>

    <h2>Streaming away from home</h2>
    <p>
      Moonlight's guide recommends pairing on your home network first. After that you have a few options, all covered in its
      <a href="https://github.com/moonlight-stream/moonlight-docs/wiki/Setup-Guide#streaming-over-the-internet" target="_blank" rel="noreferrer">internet streaming section</a>. Sunshine has a UPnP option in the Network
      section of its settings that forwards the ports for you, if your router allows UPnP. Where that does not work, for example behind carrier-grade NAT, you can put both devices on Tailscale or ZeroTier and add the PC
      to Moonlight by its address on that network.
    </p>

    <h2>Apollo or Sunshine on the PC?</h2>
    <p>
      <a href="https://github.com/ClassicOldSong/Apollo" target="_blank" rel="noreferrer">Apollo</a> is a version of Sunshine with one big extra for the Deck: on Windows it creates a virtual monitor in the size and frame
      rate that Moonlight asks for. The PC then draws the game at 1280x800, so the black bars go away, and its real monitor does not have to be on.
    </p>
    <ul class="guide-steps">
      <li><strong>Take Apollo</strong> if the PC runs Windows and you fight with black bars or have no monitor connected.</li>
      <li>
        <strong>Stay with Sunshine</strong> on Linux or a Mac, where Apollo has no virtual monitor, or if you want regular updates. Apollo's last stable version, 0.4.6, is from July 2025. Sunshine's is from September
        2026.
      </li>
    </ul>
    <p>
      Nothing changes on the Deck: you use the same Moonlight app. Remove other virtual monitor drivers from the PC first, as Apollo's makers advise, and don't run Sunshine next to it. Set Moonlight to Native (1280x800)
      and 60 or 90 FPS. If a second device gets <strong>Permission Denied</strong>, allow it to launch apps on Apollo's own page. Only the first device you pair gets every right.
    </p>

    <h2>Useful shortcuts during a stream</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Press</th>
          <th scope="col">What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Menu + View + L1 + R1</th>
          <td>Ends the stream</td>
        </tr>
        <tr>
          <th scope="row">Ctrl + Alt + Shift + S</th>
          <td>Shows speed and delay on the picture</td>
        </tr>
        <tr>
          <th scope="row">Ctrl + Alt + Shift + Z</th>
          <td>Gives mouse and keyboard back to the Deck</td>
        </tr>
        <tr>
          <th scope="row">Ctrl + Alt + Shift + M</th>
          <td>Changes how the mouse moves, for desktop work or games</td>
        </tr>
        <tr>
          <th scope="row">Ctrl + Alt + Shift + V</th>
          <td>Types your copied text on the PC</td>
        </tr>
      </tbody>
    </table>
    <p>The ones with Ctrl need a keyboard, or a back button in Steam Input that you set to those keys.</p>

    <h2>Stream from the Deck instead</h2>
    <p>To send the Deck's own screen to a TV, phone or PC, Sunshine has to run on the Deck. The <NuxtLink to="/guides/decky-sunshine">Decky Sunshine guide</NuxtLink> shows how.</p>

    <h2>Moonlight or Steam Remote Play?</h2>
    <p>
      The Deck can already stream from a PC through Steam. Valve's
      <a href="https://help.steampowered.com/en/faqs/view/0689-74B8-92AC-10F2" target="_blank" rel="noreferrer">Remote Play page</a>
      says every Steam game can be streamed between your own computers, with Steam logged in on both. Moonlight and Sunshine take more setup, but they stream any program you add to Sunshine and your whole desktop, so
      games from other launchers work too.
    </p>
    <p>To stream from a PS5 or PS4 instead of a PC, see the <NuxtLink to="/guides/steam-deck-chiaki">chiaki-ng guide</NuxtLink>.</p>

    <h2>Cloud gaming and websites in Game Mode</h2>
    <p>
      Moonlight streams from a PC you own. For services that run in a browser, the generator on this site adds a website to Game Mode as its own shortcut. See the
      <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming guide</NuxtLink> and the <NuxtLink to="/guides/steam-deck-geforce-now">GeForce NOW guide</NuxtLink>, or open the
      <NuxtLink to="/">generator</NuxtLink> and enter any URL.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
