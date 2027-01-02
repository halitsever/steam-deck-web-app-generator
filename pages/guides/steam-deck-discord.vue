<script setup lang="ts">
const faq = [
  {
    q: "Can you use Discord on Steam Deck?",
    a: "Yes. Install the Discord app from the Discover Software Center in Desktop Mode and add it to Steam as a non-Steam game, or open discord.com/app in Chrome. Both run in Game Mode next to a game. Decky Loader users can also add Steamcord or Deckcord, community plugins that put Discord in the Quick Access menu.",
  },
  {
    q: "How do I get Discord in Game Mode?",
    a: "After installing it in Desktop Mode, open Steam on the desktop, choose Add a Game, then Add a Non-Steam Game, tick Discord and add it. It appears in your library under Non-Steam.",
  },
  {
    q: "Can I talk on Discord while playing a game on Steam Deck?",
    a: "Yes. Valve says you can run a desktop app at the same time as a game: start Discord, join the voice channel, then launch the game from your library and switch between them with the STEAM button.",
  },
  {
    q: "Why does Discord show no game activity on Steam Deck?",
    a: "Flathub notes that the Discord flatpak runs in a sandbox, and that the sandbox stops Game Activity and Rich Presence from working out of the box. The Deckcord plugin lists showing your current game as your playing status.",
  },
  {
    q: "Why is there no sound when I stream my Steam Deck to Discord?",
    a: "Discord did not capture the game's audio. Restart the stream with sound sharing on. If it stays silent, stream with Vesktop, a third-party Discord client that lists Linux screen sharing with sound, or with the Steamcord plugin in Game Mode, which uses Vesktop.",
  },
  {
    q: "Is there push-to-talk for Discord on Steam Deck?",
    a: "Yes, with a Decky Loader plugin. Steamcord lists push-to-talk or mute on a controller button, and Deckcord lists push-to-talk on the R5 back button. Both are community projects, not made by Discord or Valve.",
  },
  {
    q: "Why can't my friends hear me on Discord on a Steam Deck LCD?",
    a: "Valve says the built-in microphone on the LCD model is unavailable while something is plugged into the 3.5mm jack. Use a headset with its own mic. On the OLED model, the built-in mic works alongside the jack.",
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
    seo-title="Discord on Steam Deck: Setup, Voice Chat and Stream Sound"
    description="How to get Discord on Steam Deck: the app from Discover, discord.com in Chrome or the Steamcord plugin. Plus fixes for no sound, a dead mic and silent streams."
    heading="How to install Discord on Steam Deck and keep it open while you play"
    eyebrow="DISCORD ON STEAM DECK"
    published="2026-11-28"
    updated="2026-12-25"
  >
    <p class="guide-lead">
      Steam Deck does not come with Discord, but there are three ways to add it: the Discord desktop app from the Discover Software Center, Discord's web app in Chrome, or a Decky Loader plugin such as Steamcord. Each
      one runs in Game Mode next to a game, so you can stay in a voice channel while you play.
    </p>

    <h2>Option 1: the Discord app from Discover</h2>
    <ol class="guide-steps">
      <li>Press STEAM, open <strong>Power</strong> and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the controls.</li>
      <li>Open the <strong>Discover Software Center</strong> from the taskbar, search for <strong>Discord</strong> and press <strong>Install</strong>.</li>
      <li>Open Discord once on the desktop and sign in. Press STEAM + X for the on-screen keyboard.</li>
      <li>Open the Steam client, click <strong>Add a Game</strong>, then <strong>Add a Non-Steam Game</strong>, tick <strong>Discord</strong> and click <strong>Add Selected Programs</strong>.</li>
      <li>Double-click <strong>Return to Gaming Mode</strong>. Discord is in your library under <strong>Non-Steam</strong>.</li>
    </ol>
    <p>
      Discover installs Discord from
      <a href="https://flathub.org/apps/com.discordapp.Discord" target="_blank" rel="noreferrer">Flathub</a>
      as the flatpak <code>com.discordapp.Discord</code>, with Discord Inc. listed as its developer. Flathub's page also says the flatpak runs in a sandbox, and that the sandbox stops three features from working out of
      the box: Game Activity, unrestricted file access and Rich Presence. So your friends may not see which game you are playing, and you may only reach some folders when you attach a file. To post a game screenshot,
      first <NuxtLink to="/guides/steam-deck-screenshot">find the Steam Deck screenshots folder</NuxtLink>.
    </p>
    <p>
      Keep one more thing in mind: Discord's own
      <a href="https://support.discord.com/hc/en-us/articles/213491697" target="_blank" rel="noreferrer">system requirements</a>
      list Ubuntu, Debian, openSUSE and Fedora as its supported Linux systems. SteamOS is not on that list, so Discord's support team may not help with Deck-specific problems.
    </p>

    <h2>Option 2: Discord in Chrome with the generator</h2>
    <p>
      Discord also runs in a browser at <code>discord.com/app</code>, and its requirements page lists Google Chrome 108 or later. This site's generator turns that address into a Game Mode shortcut that opens Discord full
      screen in Chrome. You need the Chrome flatpak from Discover first; see <NuxtLink to="/guides/install-chrome-steam-deck">installing Chrome on Steam Deck</NuxtLink>.
    </p>
    <GuideSteps url="https://discord.com/app" name="Discord" />
    <p>
      Before you use it for voice, open <code>discord.com/app</code> once in Chrome on the desktop, sign in and join a voice channel so Chrome asks for microphone access. Allow it. The shortcut shares that Chrome
      profile, so it starts signed in and with the permission already given.
    </p>

    <h2>Option 3: Steamcord or Deckcord, plugins for Decky Loader</h2>
    <p>
      Two community plugins put Discord in the Quick Access menu, so you can mute or read a message without leaving the game. Both need Decky Loader first; follow
      <NuxtLink to="/guides/decky-loader">our install guide</NuxtLink>.
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col"></th>
          <th scope="col">Steamcord</th>
          <th scope="col">Deckcord</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Runs</th>
          <td>Vesktop, a third-party Discord client, in the background</td>
          <td>Discord's web app with Vencord, a client mod, in the background</td>
        </tr>
        <tr>
          <th scope="row">Voice</th>
          <td>Volume per person, soundboard, push-to-talk or mute on a controller button</td>
          <td>Mute, deafen, disconnect, member list, push-to-talk on R5</td>
        </tr>
        <tr>
          <th scope="row">Messages</th>
          <td>Read and reply to DMs, groups and server channels</td>
          <td>Notifications for DMs and pings</td>
        </tr>
        <tr>
          <th scope="row">Streaming</th>
          <td>Screen sharing with the game's sound</td>
          <td>Not in its feature list</td>
        </tr>
        <tr>
          <th scope="row">Last code change</th>
          <td>December 2026</td>
          <td>June 2026</td>
        </tr>
      </tbody>
    </table>
    <p>
      The features come from the READMEs of <a href="https://github.com/Necrosiak/Steamcord" target="_blank" rel="noreferrer">Steamcord</a> and
      <a href="https://github.com/marios8543/Deckcord" target="_blank" rel="noreferrer">Deckcord</a>, checked on December 25, 2026. We have not tested either one on a Deck.
    </p>
    <ol class="guide-steps">
      <li>In Decky's settings, turn on <strong>Developer mode</strong>.</li>
      <li>Open the <strong>Developer</strong> page and choose to install a plugin from a URL.</li>
      <li>Paste the URL from the plugin's README. Decky warns that Steamcord is not from its store, and you confirm it after five seconds.</li>
    </ol>
    <p>
      Know what you add. Neither plugin comes from Discord or Valve, both use an unofficial Discord client, and Deckcord's author offers no guarantee and no official support. If Game Mode misbehaves after you add
      plugins, Valve's troubleshooting guide asks you to disable third-party add-ons and test again.
    </p>

    <h2>Which one to pick</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col"></th>
          <th scope="col">Discord app (flatpak)</th>
          <th scope="col">Discord in Chrome</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Install</th>
          <td>Discord from Discover</td>
          <td>Chrome from Discover, then the generator</td>
        </tr>
        <tr>
          <th scope="row">Game Activity, Rich Presence</th>
          <td>Blocked by the sandbox out of the box, per Flathub</td>
          <td>Not available in a browser tab</td>
        </tr>
        <tr>
          <th scope="row">Updates</th>
          <td>Through Discover</td>
          <td>Discord updates the web app, Chrome updates through Discover</td>
        </tr>
        <tr>
          <th scope="row">Opens as</th>
          <td>The desktop app window</td>
          <td>Full screen, no tabs or address bar</td>
        </tr>
      </tbody>
    </table>
    <p>
      If you already use Chrome on the Deck for other shortcuts, the web version adds nothing new to install. If you want Discord's own app and its notifications, use the flatpak. If you already run Decky Loader and want
      to mute, reply or stream without leaving the game, Steamcord comes closest to a built-in Discord.
    </p>

    <h2>Controls for Discord in Game Mode</h2>
    <p>
      Discord has no controller layout of its own. Press <strong>STEAM + X</strong> for the on-screen keyboard when you type, or <NuxtLink to="/guides/steam-deck-keyboard">connect a Bluetooth keyboard</NuxtLink> for long
      chats. For a pointer, open the Discord shortcut's controller settings and pick a template that uses the right trackpad as a mouse. Microsoft's and NVIDIA's Steam Deck guides use
      <strong>Gamepad with Mouse Trackpad</strong> for their browser shortcuts, and the same template suits Discord in either the app or Chrome.
    </p>

    <h2>Game activity and Rich Presence</h2>
    <p>Friends see what you play through Discord's Game Activity. On the Deck it depends on the option you picked:</p>
    <ul>
      <li><strong>Discord flatpak:</strong> Flathub says the sandbox blocks Game Activity and Rich Presence out of the box.</li>
      <li><strong>Discord in Chrome:</strong> a browser tab cannot see which game is running.</li>
      <li><strong>Deckcord:</strong> its README lists showing your current game as your playing status.</li>
      <li>
        <strong>Other apps with Rich Presence:</strong> the Discord flatpak's maintainers keep
        <a href="https://github.com/flathub/com.discordapp.Discord#differences-in-flatpak-version" target="_blank" rel="noreferrer">a workaround</a>
        for exposing it. They say there is none for Game Activity.
      </li>
    </ul>

    <h2>Voice chat while you play</h2>
    <p>
      Valve's
      <a href="https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C" target="_blank" rel="noreferrer">Desktop FAQ</a>
      says you can run a desktop app at the same time as a Steam game, and names chatting with friends as one of the uses. In Game Mode:
    </p>
    <ol class="guide-steps">
      <li>Launch Discord from your library and join the voice channel.</li>
      <li>Press the <strong>STEAM</strong> button, go to your library and launch the game.</li>
      <li>Both now appear in the left-hand menu when you press STEAM. Use it to switch back to Discord, for example to mute or change channels.</li>
    </ol>

    <h2>Stream Steam Deck to Discord with sound</h2>
    <p>The usual complaint is a stream that shows the game but plays nothing for the people watching. That means Discord did not capture the game's audio, even though you hear it yourself. Try these in order:</p>
    <ol class="guide-steps">
      <li>Stop the stream and start it again. Look for the option to share sound before you confirm.</li>
      <li>Close Discord completely, open it again and test in Desktop Mode, where you can see both windows.</li>
      <li>
        Use <a href="https://flathub.org/apps/dev.vencord.Vesktop" target="_blank" rel="noreferrer">Vesktop</a> from Discover for streaming. Flathub says it bundles Venmic, a library made for screen sharing with audio,
        and its README lists Linux screen sharing with sound. You sign in with your normal account, but it is a third-party client.
      </li>
      <li>To stream from Game Mode, use Steamcord from option 3, which runs Vesktop for you.</li>
    </ol>
    <p>Your friends do not need to change anything. They watch the stream in their usual Discord app.</p>

    <h2>No sound or a dead microphone</h2>
    <p>
      From Valve's
      <a href="https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28" target="_blank" rel="noreferrer">Basic Use &amp; Troubleshooting Guide</a>:
    </p>
    <ul>
      <li>On the <strong>Steam Deck LCD</strong>, the built-in microphone is unavailable while a plug is in the 3.5mm jack. Use headphones with a built-in mic if you want voice over the jack.</li>
      <li>On the <strong>Steam Deck OLED</strong>, the built-in mic works at the same time as the 3.5mm jack.</li>
      <li>With a <strong>Bluetooth</strong> headset, the built-in microphone stays available.</li>
      <li>If there is no sound from the speakers, Valve suggests checking that no other audio device is connected over Bluetooth, USB-C or the jack, then switching to a different output and back to the speakers.</li>
    </ul>
    <p>
      If the game has sound but Discord does not, the problem is inside Discord. Open <strong>User Settings</strong>, then <strong>Voice &amp; Video</strong>, and choose the output device you are listening on. If friends
      cannot hear you, check that the input device there matches the microphone you are using. Do this again after you connect or remove a headset.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
