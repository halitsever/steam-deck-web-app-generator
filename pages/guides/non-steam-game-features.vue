<script setup lang="ts">
const REMOTE_HELP = "https://help.steampowered.com/en/faqs/view/0689-74B8-92AC-10F2";
const ADD_HELP = "https://help.steampowered.com/en/faqs/view/4B8B-9697-2338-40EC";
const FAMILIES = "https://help.steampowered.com/en/faqs/view/054C-3167-DD7F-49D4";
const NEWS = "https://store.steampowered.com/news/app/593110";
const ACHIEVEMENTS = "https://partner.steamgames.com/doc/features/achievements";
const CLOUD = "https://partner.steamgames.com/doc/features/cloud";
const RPW = "https://github.com/m4dEngi/RemotePlayWhatever";

type Id = "hours" | "achievements" | "overlay" | "friends" | "together" | "stream" | "cloud" | "controller" | "art" | "family" | "record" | "workshop";

const features: { id: Id; label: string; verdict: "Yes" | "No" | "Partly"; short: string; steps: string[] }[] = [
  {
    id: "hours",
    label: "Hours played",
    verdict: "Partly",
    short: "Counted since 2026, on that computer only",
    steps: [
      "Update Steam, then start the game from your Steam library. Time only counts when Steam starts it.",
      "Look at the game's page in the library after you quit.",
      "Hours from before are not added, and players report that the count does not follow you to another computer.",
    ],
  },
  {
    id: "achievements",
    label: "Achievements",
    verdict: "No",
    short: "Steam achievements need the Steam version",
    steps: [
      "Look for achievements in the store the game came from, such as Epic, GOG or Ubisoft Connect.",
      "Check whether your purchase came with a Steam key. In Steam, open Games, Activate a Product on Steam.",
      "With a key you own the Steam version, and achievements work from then on.",
    ],
  },
  {
    id: "overlay",
    label: "Steam overlay",
    verdict: "Yes",
    short: "In most games, if Steam starts them",
    steps: [
      "Open Steam, Settings, In Game and turn on the Steam Overlay.",
      "Right-click the game, open Properties and check that the overlay is on there too.",
      "Start the game from Steam and press Shift + Tab. On Steam Deck, press the STEAM button.",
      "Nothing happens? Point the shortcut at the game's own .exe instead of a launcher.",
    ],
  },
  {
    id: "friends",
    label: "Friends see what I play",
    verdict: "Yes",
    short: "The shortcut's name shows in your status",
    steps: [
      "Friends see the name of the shortcut while the game runs, if your profile lets them see game details.",
      "To change what they read, right-click the game, open Properties and rename it.",
      "To show nothing, set yourself to Invisible in the friends list, or start the game outside Steam.",
    ],
  },
  {
    id: "together",
    label: "Remote Play Together",
    verdict: "No",
    short: "Not offered; an outside tool can force it",
    steps: [
      "Check whether the game has online play of its own. That is always smoother.",
      "The open-source tool RemotePlayWhatever can send the invite for a non-Steam game. Valve does not make or support it.",
      "Without a tool, use Discord screen share for watching, or Parsec for playing on one screen.",
    ],
  },
  {
    id: "stream",
    label: "Remote Play to my own devices",
    verdict: "Partly",
    short: "Often works, Valve does not support it",
    steps: [
      "Add the game on the computer it is installed on.",
      "Open Steam with the same account on the other device, or the Steam Link app.",
      "Find the game in the library there and choose Stream.",
      "If it stays black or loses the controls, use Moonlight with Sunshine instead.",
    ],
  },
  {
    id: "cloud",
    label: "Cloud saves",
    verdict: "No",
    short: "Steam Cloud ignores shortcuts",
    steps: [
      "Use the cloud of the store the game came from. Epic and GOG both have one for many games.",
      "On Steam Deck, Heroic Games Launcher can sync Epic and GOG saves.",
      "No cloud at all? Copy the save folder yourself before you move to another computer.",
    ],
  },
  {
    id: "controller",
    label: "Controller settings",
    verdict: "Yes",
    short: "Steam Input works for shortcuts",
    steps: [
      "Right-click the game, open Properties, Controller and choose whether Steam Input is on.",
      "Open the controller layout and start from the Gamepad template.",
      "Buttons pressed twice? Turn Steam Input off for this game, or turn off controller support inside the game.",
    ],
  },
  {
    id: "art",
    label: "Icon and cover art",
    verdict: "Yes",
    short: "You choose the images",
    steps: [
      "Icon: right-click the game, open Properties and click the small square next to its name. Pick an image.",
      "Cover: right-click the game in the library grid, then Manage, Set Custom Artwork.",
      "Banner and logo: open the game's page, right-click the wide image at the top and choose Set Custom Background or Set Custom Logo.",
    ],
  },
  {
    id: "family",
    label: "Steam Families",
    verdict: "No",
    short: "There is no Steam license to share",
    steps: ["The shortcut only exists on your computer, so family members do not see it.", "Check the rules of the store you bought the game from. It may have its own way to share."],
  },
  {
    id: "record",
    label: "Screenshots and recording",
    verdict: "Yes",
    short: "Both work while the overlay works",
    steps: ["Press F12 for a screenshot. On Steam Deck, press STEAM + R1.", "Turn on Game Recording in Steam, Settings to save clips.", "Nothing saved? Fix the overlay first. Both depend on it."],
  },
  {
    id: "workshop",
    label: "Workshop mods",
    verdict: "No",
    short: "Workshop belongs to the Steam version",
    steps: ["Look for the same mod on Nexus Mods, mod.io or the author's own page.", "Install it into the game's folder by hand or with a mod manager. Being a non-Steam game makes no difference there."],
  },
];

const picked = ref<Id>("hours");
const current = computed(() => features.find((f) => f.id === picked.value)!);

const faq = [
  {
    q: "Does Steam track hours for non-Steam games?",
    a: "Yes, since 2026, as long as you start the game from Steam. It appeared in the beta client in spring 2026. The time shows on the game's page in your library and stays on that computer. Time played before that is not counted.",
  },
  {
    q: "Can you get Steam achievements on non-Steam games?",
    a: "No. Achievements belong to the Steam version of a game and unlock through your license for it. Adding a shortcut gives you no license. If your purchase came with a Steam key, activate it and use the Steam version.",
  },
  {
    q: "Do non-Steam games show up in activity?",
    a: "Friends see the name of the shortcut in your status while the game runs, if you started it from Steam. You can change that text by renaming the shortcut under Properties.",
  },
  {
    q: "Can you use Remote Play Together with non-Steam games?",
    a: "Not with Steam alone. Valve offers it for games whose store page lists Remote Play Together. The open-source tool RemotePlayWhatever can force an invite for other games, but Valve does not support it.",
  },
  {
    q: "Does Lossless Scaling work on non-Steam games?",
    a: "Yes. On Windows it scales whatever window is in front, so it does not matter where the game came from. Run the game in windowed or borderless mode, then start the scaling.",
  },
  {
    q: "Do I need to own a game on Steam to add it?",
    a: "No. The shortcut only points at a file on your computer. Valve says it does not count as proof of ownership and does not bring updates.",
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
    seo-title="Non-Steam Games: Hours, Achievements, Overlay and More"
    description="What works when you add a non-Steam game to Steam: hours, achievements, the overlay, Remote Play Together, cloud saves and icons, with steps for each."
    heading="What works with non-Steam games in Steam"
    eyebrow="NON-STEAM GAMES"
    published="2026-12-26"
  >
    <p class="guide-lead">
      A non-Steam game in your library gets the overlay, controller settings, screenshots and, since 2026, a playtime counter. It does not get achievements, Steam Cloud, Workshop or Steam Families, because those belong
      to the Steam version of a game.
    </p>

    <h2>Pick a feature</h2>
    <div class="fix-tool">
      <fieldset>
        <legend>What do you want to use?</legend>
        <label v-for="f in features" :key="f.id" class="fix-option"
          ><input v-model="picked" type="radio" name="non-steam-feature" :value="f.id" /><span>{{ f.label }}</span></label
        >
      </fieldset>
      <div class="fix-answer" aria-live="polite">
        <p>
          <strong>{{ current.verdict }}.</strong> {{ current.short }}.
        </p>
        <ol class="fix-steps">
          <li v-for="step in current.steps" :key="step">{{ step }}</li>
        </ol>
      </div>
    </div>

    <h2>The whole list</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Feature</th>
          <th scope="col">Works?</th>
          <th scope="col">In short</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in features" :key="f.id">
          <th scope="row">{{ f.label }}</th>
          <td>{{ f.verdict }}</td>
          <td>{{ f.short }}</td>
        </tr>
      </tbody>
    </table>
    <p>
      One rule explains most of it. Steam handles anything that wraps around a running program, like the overlay. Anything that needs the game to talk to Valve's servers stays with the version sold on Steam. Valve's
      <a :href="ADD_HELP" target="_blank" rel="noreferrer">help page</a> calls the entry a shortcut and says it brings no updates.
    </p>

    <h2>Hours played: new in 2026</h2>
    <p>
      For years the answer was no, and many pages still say so. In spring 2026 players noticed that the beta client had started to count time for non-Steam games, on PC and on Steam Deck. Valve's
      <a :href="NEWS" target="_blank" rel="noreferrer">update notes</a> did not announce it, so the details below come from players.
    </p>
    <ul>
      <li>The clock runs only when Steam starts the game.</li>
      <li>The hours are stored on that computer. They are not copied to your other machines.</li>
      <li>Games that open through a second launcher can be counted wrong, because Steam may be watching the launcher.</li>
    </ul>
    <p>If you want one total across every store and computer, a library app such as Playnite on Windows does that job better.</p>

    <h2>Why achievements don't work</h2>
    <p>
      The developer sets up achievements <a :href="ACHIEVEMENTS" target="_blank" rel="noreferrer">inside Steam</a>, and the game unlocks them through Steam while your account owns it. A copy from another store has
      nothing to unlock them with. The same goes for <a :href="CLOUD" target="_blank" rel="noreferrer">Steam Cloud</a>, which the developer switches on for the Steam version. Tools that show achievement pop-ups for other
      games keep their own list. Nothing from them reaches your Steam profile.
    </p>

    <h2>The overlay does not open</h2>
    <ol class="guide-steps">
      <li>Close the game and its launcher completely. If the launcher already runs in the background, Steam has nothing to attach to.</li>
      <li>Check the <strong>Target</strong> under Properties. It should be the game's own file, not the launcher and not a desktop shortcut.</li>
      <li>If the game runs as administrator on Windows, start Steam as administrator too.</li>
      <li>Switch the game from full screen to borderless window.</li>
      <li>Turn off other overlays, such as the ones from Discord, your graphics card or MSI Afterburner.</li>
    </ol>
    <p>Some anti-cheat systems block the overlay in games not started from their own launcher. There is no safe way around that.</p>

    <h2>Remote Play and Remote Play Together</h2>
    <p>
      The names are close, but these are two features. <strong>Remote Play</strong> sends a game from your PC to your own devices. Valve's <a :href="REMOTE_HELP" target="_blank" rel="noreferrer">Remote Play page</a> says
      that streaming non-Steam games "may work but is not officially supported". <strong>Remote Play Together</strong> lets a friend join your couch game over the internet, and Valve lists the games that have it on their
      store pages.
    </p>
    <p>
      For other games, <a :href="RPW" target="_blank" rel="noreferrer">RemotePlayWhatever</a> can force the invite. It is made by a volunteer, and a Steam update can break it. We have not tested it. If you only want to
      play your own PC games on the Deck, <NuxtLink to="/guides/steam-deck-moonlight">Moonlight</NuxtLink> is the steadier choice.
    </p>

    <h2>Change the icon of a non-Steam game</h2>
    <p>
      Right-click the game, open <strong>Properties</strong> and click the small square next to its name, then pick an image or an <code>.exe</code> that contains the icon you want. The cover in the library is a separate
      image: <strong>Manage</strong>, <strong>Set Custom Artwork</strong>. Free covers for thousands of games are on SteamGridDB, and the <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink> shows
      the quick way on Steam Deck.
    </p>

    <h2>On Steam Deck and other SteamOS devices</h2>
    <p>
      The list is the same there, with one improvement. Since the client update of October 13, 2026, a Windows program you add as a non-Steam game runs in Proton by default. Before that you had to force a compatibility
      tool by hand. The steps for adding a game are in <NuxtLink to="/guides/add-non-steam-game">Add a non-Steam game to Steam or Steam Deck</NuxtLink>. Family sharing is explained in Valve's
      <a :href="FAMILIES" target="_blank" rel="noreferrer">Steam Families guide</a>.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>

<style scoped>
.fix-tool {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.fix-tool fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.fix-tool legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.fix-option {
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.fix-option input {
  position: absolute;
  opacity: 0;
}
.fix-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.fix-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.fix-option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.fix-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.fix-answer p {
  margin: 0 0 12px;
}
.fix-steps {
  margin: 0;
  padding-left: 1.4em;
}
.fix-steps li {
  margin-bottom: 10px;
}
</style>
