<script setup lang="ts">
const CLIENT_OCT = "https://steamcommunity.com/games/1675200/announcements/detail/675134162359815514";
const OS_38 = "https://steamcommunity.com/games/1675200/announcements/detail/697641379212298073";
const OS_3811 = "https://steamcommunity.com/games/1675200/announcements/detail/685257114654870689";
const OS_3103 = "https://steamcommunity.com/games/1675200/announcements/detail/562550611789219397";
const CLIENT_SEP = "https://steamcommunity.com/games/1675200/announcements/detail/529856925490219192";

/** Keyboard fixes named in Valve's own update notes, newest first. */
const fixes = [
  { problem: "Letters do not appear in some desktop apps, such as Chrome with a non-Latin layout", fixedIn: "SteamOS 3.10.3 Beta, December 2026", href: OS_3103 },
  { problem: "Keyboard does not open the first time you call it on the desktop", fixedIn: "Steam client, October 13, 2026", href: CLIENT_OCT },
  { problem: "Letters are dropped while typing with both trackpads", fixedIn: "Steam client, October 13, 2026", href: CLIENT_OCT },
  { problem: "Keyboard stops popping up in non-Steam games after sleep or a Wi-Fi toggle", fixedIn: "Steam client, October 13, 2026", href: CLIENT_OCT },
  { problem: "No keyboard on the Desktop Mode lock screen", fixedIn: "SteamOS 3.8.11, June 2026", href: OS_3811 },
  { problem: "Desktop Mode ignores the layout and language set in Game Mode", fixedIn: "SteamOS 3.8, June 2026", href: OS_38 },
  { problem: "STEAM + X does nothing while you stream a game", fixedIn: "Steam client, September 9, 2025", href: CLIENT_SEP },
];

const faq = [
  {
    q: "How do I bring up the keyboard on Steam Deck?",
    a: "Hold the STEAM button and press X. It works in Game Mode, and in Desktop Mode as long as the Steam client is running. In Game Mode, selecting a text box normally opens the keyboard too.",
  },
  {
    q: "Why is my Steam Deck keyboard not showing up in Desktop Mode?",
    a: "Usually because Steam is closed. The Steam client draws the keyboard, so open Steam from the desktop icon and press STEAM + X again. If a game is in front, the keyboard may not appear at all: that is an open bug on Valve's tracker.",
  },
  {
    q: "How do I move the keyboard when it covers the text box?",
    a: "Press Shift on the on-screen keyboard. The bottom right key changes to Move, which sends the keyboard to another part of the screen. On the desktop it can take two or three presses to reach the top. In Game Mode menus the Move key is currently missing, which is a reported bug.",
  },
  {
    q: "Can you use a keyboard and mouse on Steam Deck?",
    a: "Yes. Pair a Bluetooth keyboard and mouse under Settings, Bluetooth, or plug USB ones into the USB-C port with a hub or dock.",
  },
  {
    q: "How do I change the keyboard language or theme?",
    a: "In Game Mode, press STEAM and open Settings, then Keyboard. Pick the active keyboards there to add a language, and choose a theme from the same page. Since SteamOS 3.8, Desktop Mode follows the Game Mode layout.",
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
    seo-title="How to Open the Keyboard on Steam Deck (and Fix It)"
    description="Press STEAM + X to open the Steam Deck keyboard. If it is not showing up in Desktop Mode, start Steam first. More fixes, a keyboard icon and Bluetooth setup."
    heading="How to open the keyboard on Steam Deck"
    eyebrow="STEAM DECK KEYBOARD"
    published="2026-12-25"
  >
    <p class="guide-lead">
      Hold the <strong>STEAM</strong> button and press <strong>X</strong>. The on-screen keyboard opens in Game Mode, and in Desktop Mode too while the Steam client is running. If nothing happens on the desktop, open
      Steam from its icon and press STEAM + X again.
    </p>

    <h2>Open, close and move the keyboard</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What you want</th>
          <th scope="col">What to press</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Open it</th>
          <td>STEAM + X</td>
        </tr>
        <tr>
          <th scope="row">Close it</th>
          <td>B, or the close key at the bottom right</td>
        </tr>
        <tr>
          <th scope="row">Move it off the text box</th>
          <td>Shift on the keyboard, then the Move key at the bottom right</td>
        </tr>
        <tr>
          <th scope="row">Type</th>
          <td>Touchscreen, D-pad, sticks or both trackpads</td>
        </tr>
        <tr>
          <th scope="row">See every STEAM combo</th>
          <td>Hold the STEAM button</td>
        </tr>
      </tbody>
    </table>
    <p>
      In Game Mode a text box normally opens the keyboard by itself when you select it. On the desktop it does not: click into the box first, then press STEAM + X. For long text, rest a thumb on each trackpad. Each
      trackpad then covers its own half of the keyboard.
    </p>

    <h2>Keyboard not showing up in Desktop Mode</h2>
    <p>
      The desktop has no keyboard of its own. The Steam client draws it, and Valve's
      <a href="https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C" target="_blank" rel="noreferrer">desktop FAQ</a> says STEAM + X works while Steam is running. Go through these in order:
    </p>
    <ol class="guide-steps">
      <li><strong>Look for the Steam icon</strong> at the right end of the taskbar. If it is missing, double-tap <strong>Steam</strong> on the desktop and wait until the client has loaded.</li>
      <li><strong>Restart Steam</strong> if the icon is there. Right-click it with L2, exit Steam, then start Steam again. If it is frozen, end it in the System Monitor app.</li>
      <li><strong>Check what is in front.</strong> With a game in focus the keyboard may refuse to open, see the next section.</li>
      <li><strong>Update.</strong> In Game Mode, open Settings, System and install what is offered. Several keyboard bugs were fixed in 2026, listed below.</li>
      <li><strong>Go back to Game Mode</strong> with the Return to Gaming Mode icon, then switch to the desktop again. This starts a fresh Steam session.</li>
    </ol>

    <h3>It opens on the desktop but not in a game</h3>
    <p>
      This one is not your setup. Valve's tracker has an
      <a href="https://github.com/ValveSoftware/steam-for-linux/issues/12920" target="_blank" rel="noreferrer">open report</a> from February 2026: in Desktop Mode, STEAM + X does nothing while a game has focus. The
      reporter had already tried a reboot, a SteamOS repair and another button. The report was still open on December 25, 2026. What works:
    </p>
    <ul>
      <li>Play that game from Game Mode, where the shortcut is not affected.</li>
      <li>Run the game in a window and click another app before you press STEAM + X.</li>
      <li>Connect a real keyboard if the game needs a lot of typing.</li>
    </ul>

    <h2>Put a keyboard icon on the desktop</h2>
    <p>
      Steam also opens its keyboard from a link, <code>steam://open/keyboard</code>. <a href="https://github.com/libsdl-org/SDL/blob/main/src/video/x11/SDL_x11keyboard.c" target="_blank" rel="noreferrer">SDL</a>, a
      library many Linux games are built on, calls the keyboard the same way. An icon with that link helps when the X button is worn out or the Deck is docked with only a mouse. Paste this into
      <NuxtLink to="/guides/steam-deck-terminal">Konsole</NuxtLink>:
    </p>
    <pre class="guide-code"><code>cat &gt; ~/Desktop/keyboard.desktop &lt;&lt;'EOF'
[Desktop Entry]
Type=Application
Name=Open keyboard
Icon=input-keyboard
Exec=xdg-open steam://open/keyboard
EOF
chmod +x ~/Desktop/keyboard.desktop</code></pre>
    <p>Double-tap the new icon while Steam is running. It needs no sudo, and you can delete the file whenever you like. It uses the same Steam keyboard, so it does not get around the bug with games in focus.</p>

    <h2>Keyboard problems Valve has already fixed</h2>
    <p>If your problem is in this list, updating is the fix. The versions come from Valve's own update notes.</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Problem</th>
          <th scope="col">Fixed in</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in fixes" :key="f.problem">
          <th scope="row">{{ f.problem }}</th>
          <td>
            <a :href="f.href" target="_blank" rel="noreferrer">{{ f.fixedIn }}</a>
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      One more is still open: in Game Mode menus with no game running, the
      <a href="https://github.com/ValveSoftware/steam-for-linux/issues/13831" target="_blank" rel="noreferrer">Move key never appears</a>, so the keyboard can cover a field such as Launch Options. A physical keyboard, or
      editing the launch options from Steam on the desktop, avoids it.
    </p>

    <h2>Change the language, layout or theme</h2>
    <p>
      In Game Mode, press STEAM and open <strong>Settings</strong>, then <strong>Keyboard</strong>. Edit the active keyboards to add a language. Themes are on the same page, with a few free ones included and more in the
      Steam Points Shop. From SteamOS 3.8 on, the desktop follows the layout and language you set here.
    </p>

    <h2>Connect a Bluetooth or USB keyboard and mouse</h2>
    <ol class="guide-steps">
      <li>Put the keyboard in pairing mode. On most models you hold its Bluetooth key until a light blinks.</li>
      <li>On the Deck, press STEAM and open <strong>Settings</strong>, <strong>Bluetooth</strong>. Turn Bluetooth on.</li>
      <li>Select the keyboard in the list. If a code appears on the screen, type it on the new keyboard and press Enter.</li>
      <li>Do the same with the mouse.</li>
    </ol>
    <p>
      Not in the list? Valve's
      <a href="https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28" target="_blank" rel="noreferrer">troubleshooting guide</a> says to turn on <strong>Show all devices</strong> on that page. If a keyboard that
      used to work stops connecting, forget it and pair it again. USB keyboards and wireless dongles need a USB-C hub or dock, because the Deck has a single USB-C port.
    </p>
    <p>
      In games, a physical keyboard works when the game itself accepts keyboard input. To send keys from the Deck's own buttons instead, open the game's controller settings with the gamepad icon and assign a key to a
      button. The <NuxtLink to="/guides/steam-deck-netflix">Netflix guide</NuxtLink> has an example layout.
    </p>

    <h2>Related guides</h2>
    <p>
      The <NuxtLink to="/steam-deck-shortcuts">Steam Deck shortcuts cheat sheet</NuxtLink> lists the other button combos and prints on one page. For right-click, the pointer and getting back to Game Mode, see the
      <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink>.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>
