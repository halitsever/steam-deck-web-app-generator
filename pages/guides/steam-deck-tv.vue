<script setup lang="ts">
const DOCKING = "https://help.steampowered.com/en/faqs/view/4C18-08B5-DEC9-3AF4";
const DOCK = "https://store.steampowered.com/steamdeckdock";
const SPECS = "https://www.steamdeck.com/en/tech";
const REMOTE_PLAY = "https://store.steampowered.com/remoteplay";
const REMOTE_HELP = "https://help.steampowered.com/en/faqs/view/0689-74B8-92AC-10F2";
const NEWS = "https://store.steampowered.com/news/app/1675200";

type Link = "dock" | "adapter" | "wireless";
type Need = "setup" | "black" | "size" | "soft" | "sound";

const links: { id: Link; label: string }[] = [
  { id: "dock", label: "Dock or USB-C hub" },
  { id: "adapter", label: "USB-C to HDMI cable" },
  { id: "wireless", label: "No cable" },
];

const needs: { id: Need; label: string }[] = [
  { id: "setup", label: "Connect it" },
  { id: "black", label: "Nothing on the TV" },
  { id: "size", label: "Picture is cut off or too small" },
  { id: "soft", label: "Blurry or slow" },
  { id: "sound", label: "No sound" },
];

const link = ref<Link>("dock");
const need = ref<Need>("setup");

const size = [
  "On the Deck, open STEAM, Settings, Display.",
  "Turn off Automatically Scale User Interface and move the slider until the menu fits the TV.",
  "Edges still missing? Look for Overscan in the picture settings of the TV and turn it off.",
];
const soft = [
  "Turn on Game Mode on the TV, and turn off motion smoothing.",
  "Open STEAM, Settings, Display on the Deck and check the resolution and the refresh rate of the TV.",
  "In the same place, look at Maximum Game Resolution. A low value makes games look soft on a big screen, a high one makes them slow.",
  "If the game is slow, set it to 1080p or 720p in its own settings.",
];
const sound = [
  "Turn up the volume on the TV and check that it is not muted.",
  "Press STEAM, open Settings, Audio and choose the HDMI or DisplayPort output.",
  "Unplug the video cable, wait a few seconds and plug it back in.",
  "For 5.1 or 7.1, choose the number of channels once in Desktop Mode. The steps are further down this page.",
];

const plans: Record<Link, Record<Need, string[]>> = {
  dock: {
    setup: [
      "Plug the charger into the USB-C power port of the dock.",
      "Run an HDMI cable from the dock to the TV.",
      "Plug the USB-C cable of the dock into the Deck.",
      "Choose that HDMI input on the TV. The Deck's own screen goes black, and that is normal.",
      "Pair a controller under Settings, Bluetooth.",
    ],
    black: [
      "Check the input on the TV. It has to match the HDMI port you used.",
      "Look at the Deck. If its own screen is still on, it has not found the TV: unplug the Deck, the charger and the HDMI cable from the dock, then plug everything back in.",
      "Unplug the Deck, turn on External display safe mode under Settings, Display, and plug it in again.",
      "Try another HDMI cable and another HDMI port on the TV.",
      "Connect a laptop or phone with video output to the dock. If that one stays dark too, the dock or the cable is the problem.",
    ],
    size,
    soft,
    sound,
  },
  adapter: {
    setup: [
      "Get a USB-C to HDMI adapter or cable that is active. A model with a USB-C charging port lets you play and charge.",
      "Plug it into the USB-C port on top of the Deck, and the HDMI end into the TV.",
      "Choose that HDMI input on the TV. The Deck's own screen goes black, and that is normal.",
      "Pair a controller under Settings, Bluetooth.",
    ],
    black: [
      "Check the input on the TV. It has to match the HDMI port you used.",
      "Unplug the adapter, turn on External display safe mode under Settings, Display, and plug it in again.",
      "Try the adapter with a laptop or phone that has video output. Many USB-C cables only charge.",
      "Try a shorter HDMI cable, or another one, and another port on the TV.",
    ],
    size,
    soft,
    sound,
  },
  wireless: {
    setup: [
      "Install the free Steam Link app on the TV or on the box connected to it. It runs on Android TV, Fire TV and Apple TV.",
      "Put the Deck and the TV on the same network. Use Ethernet for at least one of them if you can.",
      "On the Deck, open Settings, Remote Play and turn Remote Play on.",
      "Open Steam Link on the TV, pick the Deck and type the PIN it shows into the Deck.",
      "Pair the controller with the TV, then start a game.",
    ],
    black: [
      "Check that the Deck is awake and that both devices are on the same network, not on a guest Wi-Fi.",
      "Update Steam on the Deck, then restart the Deck and the Steam Link app.",
      "Start the game once on the Deck itself, so its first setup screens are out of the way.",
      "Still black? Use a cable. Not every game streams well.",
    ],
    size: ["Lower the resolution in the streaming settings of Steam Link.", "Edges missing? Look for Overscan in the picture settings of the TV and turn it off."],
    soft: [
      "Move the Deck to 5 GHz Wi-Fi, or put it on Ethernet with a hub.",
      "Connect the TV to the router with a cable.",
      "Choose Fast instead of Beautiful in the streaming settings of Steam Link.",
      "Lower the resolution of the game. The Deck has to run it and encode the video at the same time.",
    ],
    sound: ["Turn up the volume on the TV and on the Deck.", "Close the stream, open it again and start the game from Steam Link.", "Still silent? Restart Steam on the Deck."],
  },
};

const steps = computed(() => plans[link.value][need.value]);

const faq = [
  {
    q: "Can you connect a Steam Deck to a TV without a dock?",
    a: "Yes. A USB-C to HDMI adapter or cable does the same job, as long as it is active. Pick one with a USB-C charging port if you want to play for longer. The other way is wireless, with the Steam Link app on the TV.",
  },
  {
    q: "Can you cast a Steam Deck to a TV?",
    a: "Not with a cast button. SteamOS has no Chromecast, AirPlay or Miracast option in Game Mode. The Steam Link app does something close: it runs on the TV and streams the game from the Deck over your network.",
  },
  {
    q: "Why does the Steam Deck screen go black when I connect it to a TV?",
    a: "That is how Game Mode works. Valve says the Deck shows the picture on one screen at a time. To use both screens, restart into Desktop Mode and start the game there.",
  },
  {
    q: "Can the Steam Deck play in 4K on a TV?",
    a: "The menu and video can reach the TV in 4K at 60 Hz through the official dock. Most games are too heavy for that. Set those to 1080p or 720p and let the TV fill the screen.",
  },
  {
    q: "Can I use the Steam Deck as the controller while it is on the TV?",
    a: "Yes, if the cable is long enough. The buttons keep working while the picture is on the TV. With a dock across the room, a Bluetooth controller is easier.",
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
    seo-title="How to Connect Steam Deck to a TV, With or Without a Dock"
    description="Connect a Steam Deck to a TV with a dock, a USB-C to HDMI cable or no cable at all. Pick your setup and get the steps, plus fixes for a black screen."
    heading="Connect a Steam Deck to a TV"
    eyebrow="STEAM DECK ON A TV"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Plug a USB-C dock or a USB-C to HDMI adapter into the top of the Deck, run HDMI to the TV and choose that input. The Deck's own screen turns off and the game moves to the TV. Without a cable, the
      <strong>Steam Link</strong> app on the TV can stream from the Deck.
    </p>

    <h2>Find the steps for your setup</h2>
    <div class="fix-tool">
      <fieldset>
        <legend>How do you connect it?</legend>
        <label v-for="l in links" :key="l.id" class="fix-option"
          ><input v-model="link" type="radio" name="tv-link" :value="l.id" /><span>{{ l.label }}</span></label
        >
      </fieldset>
      <fieldset>
        <legend>What do you need?</legend>
        <label v-for="n in needs" :key="n.id" class="fix-option"
          ><input v-model="need" type="radio" name="tv-need" :value="n.id" /><span>{{ n.label }}</span></label
        >
      </fieldset>
      <ol class="fix-steps" aria-live="polite">
        <li v-for="step in steps" :key="step">{{ step }}</li>
      </ol>
    </div>

    <h2>Dock, cable or wireless</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Way</th>
          <th scope="col">Good for</th>
          <th scope="col">Watch out for</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Dock or hub</th>
          <td>A Deck that lives next to the TV. It charges and has ports for a keyboard and Ethernet.</td>
          <td>Needs USB-C Power Delivery to charge the Deck</td>
        </tr>
        <tr>
          <th scope="row">USB-C to HDMI</th>
          <td>Travel, hotels, a friend's TV</td>
          <td>Takes the only USB-C port, so no charging on simple models</td>
        </tr>
        <tr>
          <th scope="row">Steam Link</th>
          <td>Slow games, and a TV you cannot reach with a cable</td>
          <td>Adds delay and depends on your network</td>
        </tr>
      </tbody>
    </table>
    <p>
      You don't need Valve's own dock. Valve says most USB-C hubs and docks work, while Thunderbolt and DisplayLink docks are not officially supported. Its
      <a :href="DOCK" target="_blank" rel="noreferrer">own dock</a> has HDMI 2.0 and DisplayPort 1.4, goes up to 4K at 60 Hz or 1440p at 120 Hz, and comes with a charger.
    </p>

    <h2>The TV says no signal</h2>
    <p>
      Look at the Deck first. In Game Mode its own screen turns off as soon as it finds a TV. If the Deck stays lit, it has not seen the TV at all, and the cable, the adapter or the dock is the place to look. If the Deck
      is dark and the TV is too, they have found each other but can't agree on a picture.
    </p>
    <h3>The Deck is dark too: use safe mode</h3>
    <p>
      Unplug the Deck, open <strong>Settings, Display</strong>, turn on <strong>External display safe mode</strong> and plug it back in. The Deck then sends a low resolution that nearly every TV accepts. If that works,
      Valve points at the cable: a long or damaged one can't carry the full signal. It recommends cables made for HDMI 2.0 or newer.
    </p>
    <h3>The Deck stays lit: reset the dock</h3>
    <p>
      A dock keeps drawing power from the Deck, so pulling only the charger does not reset it. Unplug the Deck, the charger and the HDMI cable, wait 10 seconds and plug them in again. On Valve's dock this can also start
      a firmware update. The full list is in <a :href="DOCKING" target="_blank" rel="noreferrer">Valve's docking guide</a>.
    </p>
    <h3>TCL TVs and other fixes by update</h3>
    <p>Some TV problems were bugs that Valve has already fixed. Install updates under <strong>Settings, System</strong> before you buy a new cable.</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Version</th>
          <th scope="col">What it fixed or added</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">SteamOS 3.8, June 2026</th>
          <td>Blank screen on certain TCL TVs with Valve's dock (the dock needs its update too), HDR on external screens, better menu size on TVs</td>
        </tr>
        <tr>
          <th scope="row">SteamOS 3.8.28, September 2026</th>
          <td>HDMI sound dropping out with some games and TVs, more reliable detection when you plug in HDMI</td>
        </tr>
        <tr>
          <th scope="row">SteamOS 3.9, October 2026</th>
          <td>Frame limits that ran games slower than intended on certain external displays</td>
        </tr>
      </tbody>
    </table>
    <p>The dates and notes come from <a :href="NEWS" target="_blank" rel="noreferrer">Valve's update posts</a>.</p>

    <h2>Games look blurry on the TV</h2>
    <p>
      The Deck's screen has 1280 x 800 pixels, and a 4K TV has eight times as many. A game that still runs at the small size gets stretched. Open <strong>Settings, Display</strong> and look at
      <strong>Maximum Game Resolution</strong>. Older guides tell you to look under Advanced, but Valve moved the setting out of there in June 2026. A single game can have its own value under
      <strong>Properties, Game Resolution</strong>.
    </p>
    <p>
      Don't go straight to 4K. The Deck's chip was made for its small screen, and every step up costs frames. Start at 1080p for lighter games and 720p for heavy ones. Remember the setting when you play in your hands
      again: a high value there only makes games slower.
    </p>

    <h2>5.1 and 7.1 sound</h2>
    <p>
      Surround sound is set up once, in Desktop Mode. With the TV connected, select the speaker icon on the taskbar, find the HDMI or DisplayPort slider, open its menu and choose the number of channels. Valve says the
      choice stays when you go back to Game Mode. If you have not used the desktop before, see <NuxtLink to="/guides/steam-deck-desktop-mode">how to open Desktop Mode</NuxtLink>.
    </p>

    <h2>Wireless: Steam Link on the TV</h2>
    <p>
      Steam Link connects a screen to any computer that runs Steam, and the Deck is one. <a :href="REMOTE_PLAY" target="_blank" rel="noreferrer">Valve lists</a> Android TV, Amazon Fire TV and Apple TV among the devices
      it runs on. If your TV has none of these, a small streaming box adds it.
    </p>
    <p>
      The Deck does double work here, because it runs the game and sends the video. <a :href="REMOTE_HELP" target="_blank" rel="noreferrer">Valve recommends</a> a wired network and a lower game resolution. If you also
      own a gaming PC, stream from that instead and leave the Deck out of it.
    </p>

    <p>Want to see emulators or other launchers on the TV as well? <NuxtLink to="/guides/decky-sunshine">Decky Sunshine</NuxtLink> sends the whole screen of the Deck.</p>

    <h2>Related guides</h2>
    <p>
      Next you need something to hold: <NuxtLink to="/guides/steam-deck-controller">connect a PS5, PS4 or Xbox controller</NuxtLink>. For films, read what the Deck can do with
      <NuxtLink to="/guides/steam-deck-netflix">Netflix</NuxtLink> and <NuxtLink to="/guides/steam-deck-youtube">YouTube</NuxtLink>. If the Deck itself stays dark without a TV, go to
      <NuxtLink to="/guides/steam-deck-not-turning-on">Steam Deck not turning on</NuxtLink>. The size of the built-in screen comes from <a :href="SPECS" target="_blank" rel="noreferrer">Valve's tech specs</a>.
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
.fix-hint {
  margin: 0 0 16px;
  font-size: 0.9em;
  opacity: 0.8;
}
.fix-steps {
  margin: 0;
  padding: 16px 0 0 1.4em;
  border-top: 1px solid var(--line);
}
.fix-steps li {
  margin-bottom: 10px;
}
</style>
