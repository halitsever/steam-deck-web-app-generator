<script setup lang="ts">
const BASICS = "https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28";
const DOCKING = "https://help.steampowered.com/en/faqs/view/4C18-08B5-DEC9-3AF4";
const STEAM_CONTROLLER = "https://help.steampowered.com/en/faqs/view/33E8-5EDF-24E6-4CFB";
const DUALSENSE = "https://www.playstation.com/en-us/support/hardware/pair-dualsense-controller-bluetooth/";
const DUALSENSE_FIX = "https://www.playstation.com/en-us/support/hardware/troubleshoot-dualsense/";
const DUALSHOCK = "https://www.playstation.com/en-us/support/hardware/ps4-pair-dualshock-4-wireless-with-pc-or-mac/";
const XBOX = "https://support.xbox.com/en-US/help/hardware-network/controller/connect-xbox-wireless-controller-to-pc";
const XBOX_UPDATE = "https://support.xbox.com/en-US/help/hardware-network/controller/update-xbox-wireless-controller";
const XBOX_REVERT = "https://support.xbox.com/en-US/help/hardware-network/accessories/controller-firmware-reversion";
const SWITCH_PRO = "https://www.nintendo.com/au/support/articles/how-to-pair-the-nintendo-switch-pro-controller/";

type Pad = "ps5" | "ps4" | "xbox" | "switch" | "steam";
type Need = "pair" | "missing" | "drops";

const pads: { id: Pad; label: string; listed: string; mode: string; fix: string }[] = [
  {
    id: "ps5",
    label: "PS5 DualSense",
    listed: "DualSense",
    mode: "Unplug the controller and hold the PS button until its lights go off. Then hold Create, the small button left of the touchpad, and hold PS as well until the light bar blinks.",
    fix: "Reset the controller: push a pin into the small hole next to the Sony logo on the back and hold it for at least 5 seconds. Then pair it again.",
  },
  {
    id: "ps4",
    label: "PS4 DualShock 4",
    listed: "Wireless Controller",
    mode: "Unplug the controller and hold the PS button until its light goes off. Then hold SHARE, and hold PS as well until the light bar flashes.",
    fix: "Turn off the PS4 or PS5 it belongs to, so the controller does not connect to the console first.",
  },
  {
    id: "xbox",
    label: "Xbox",
    listed: "Xbox Wireless Controller",
    mode: "Press the Xbox button to turn it on. Then hold the Pair button on the top edge for 3 seconds until the Xbox button flashes fast.",
    fix: "Update its firmware on an Xbox or a Windows PC, in the Xbox Accessories app. Valve says many Xbox controllers need this before they work properly with the Deck. If the trouble began after an update, the same app can take the controller back to an older firmware.",
  },
  {
    id: "switch",
    label: "Switch Pro",
    listed: "Pro Controller",
    mode: "Hold the small SYNC button on the top edge, next to the USB-C port, until the player lights start to run.",
    fix: "Install SteamOS 3.8.28 or later. Valve fixed unstable Bluetooth with the first Switch Pro Controller in that version. To reset the controller, press SYNC once and then any other button, and pair it again.",
  },
  {
    id: "steam",
    label: "Steam Controller (2026)",
    listed: "Steam Ctrl (BT)",
    mode: "Start with the controller off. Hold B + R1 + Steam, and keep holding after the first chime until you hear a second one and the light blinks blue in pairs.",
    fix: "Use the Puck that came with it in a USB-C hub or dock. Valve recommends it over Bluetooth for the fastest and most reliable connection.",
  },
];

const needs: { id: Need; label: string }[] = [
  { id: "pair", label: "Connect it for the first time" },
  { id: "missing", label: "It does not show up or will not pair" },
  { id: "drops", label: "It drops out or lags" },
];

const pad = ref<Pad>("ps5");
const need = ref<Need>("pair");

const steps = computed(() => {
  const p = pads.find((x) => x.id === pad.value)!;
  const plans: Record<Need, string[]> = {
    pair: [
      "On the Deck, press STEAM and open Settings, Bluetooth. Turn Bluetooth on.",
      p.mode,
      `Select the controller in the list on the Deck. Look for ${p.listed}.`,
      "Press a few buttons in the menu. If the Deck reacts, you are done.",
    ],
    missing: [
      "In Settings, Bluetooth on the Deck, turn on Show all devices.",
      "If the controller is already in the list, select it, press the Menu button and forget it.",
      p.mode,
      p.fix,
      "Install any update under Settings, System, restart the Deck and try once more.",
      "Still nothing? Connect it with a USB cable that carries data, not only power.",
    ],
    drops: [
      "Disconnect the controller and connect it again. If that does not last, forget it and pair it again.",
      "Keep a clear line between controller and Deck. A Deck behind the TV or in a cabinet loses the signal.",
      "Move the Deck to a 5 GHz Wi-Fi network, or use Ethernet on the dock. 2.4 GHz Wi-Fi gets in the way of Bluetooth.",
      "Move USB 3 drives, webcams and capture cards away from the Deck.",
      p.fix,
    ],
  };
  return plans[need.value];
});

const faq = [
  {
    q: "What controllers work with Steam Deck?",
    a: "PS5 DualSense, PS4 DualShock 4, Xbox controllers with Bluetooth, the Switch Pro Controller and Valve's Steam Controller all pair over Bluetooth. Xbox One pads without Bluetooth need a USB cable.",
  },
  {
    q: "Why is my Xbox controller not connecting to my Steam Deck?",
    a: "Old firmware is a common cause. Valve says many Xbox controllers need an update before they work properly with the Deck. Plug the controller into an Xbox or a Windows PC, update it in the Xbox Accessories app, then forget it on the Deck and pair it again.",
  },
  {
    q: "Can a Bluetooth controller wake a Steam Deck from sleep?",
    a: "Yes. The OLED model has done this since it came out. On the LCD model, Valve turned it back on with SteamOS 3.8 in June 2026, so update the Deck first if yours stays asleep.",
  },
  {
    q: "Can I connect more than one controller?",
    a: "Yes. Pair them one after the other. In a game, press STEAM, open Controller settings and choose Reorder Controllers to decide who is player one.",
  },
  {
    q: "Can I use the Steam Deck as a controller for my PC?",
    a: "Yes, through Remote Play. Open Steam on both devices with the same account, open the game on the Deck, press the arrow next to Play and pick your PC. The game runs on the PC and shows on its monitor, while the Deck sends the buttons.",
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
    seo-title="Connect a PS5, PS4 or Xbox Controller to Steam Deck"
    description="Pick your controller and get the pairing steps for Steam Deck: PS5, PS4, Xbox, Switch Pro or Steam Controller, plus fixes when it will not connect."
    heading="Connect a controller to Steam Deck"
    eyebrow="STEAM DECK CONTROLLERS"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Open <strong>Settings, Bluetooth</strong> on the Deck and put the controller in pairing mode. On a PS5 pad, hold <strong>Create + PS</strong>. On a PS4 pad, hold <strong>SHARE + PS</strong>. On an Xbox pad, hold
      the <strong>Pair</strong> button for 3 seconds. Then select it in the list.
    </p>

    <h2>Find the steps for your controller</h2>
    <div class="fix-tool">
      <fieldset>
        <legend>Which controller?</legend>
        <label v-for="p in pads" :key="p.id" class="fix-option"
          ><input v-model="pad" type="radio" name="pad" :value="p.id" /><span>{{ p.label }}</span></label
        >
      </fieldset>
      <fieldset>
        <legend>What do you need?</legend>
        <label v-for="n in needs" :key="n.id" class="fix-option"
          ><input v-model="need" type="radio" name="pad-need" :value="n.id" /><span>{{ n.label }}</span></label
        >
      </fieldset>
      <ol class="fix-steps" aria-live="polite">
        <li v-for="step in steps" :key="step">{{ step }}</li>
      </ol>
    </div>

    <h2>Pairing mode for each controller</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Controller</th>
          <th scope="col">What to hold</th>
          <th scope="col">Ready when</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">PS5 DualSense</th>
          <td>Create + PS, with the pad off</td>
          <td>The light bar blinks</td>
        </tr>
        <tr>
          <th scope="row">PS4 DualShock 4</th>
          <td>SHARE + PS, with the pad off</td>
          <td>The light bar flashes</td>
        </tr>
        <tr>
          <th scope="row">Xbox with Bluetooth</th>
          <td>Pair for 3 seconds, with the pad on</td>
          <td>The Xbox button flashes fast</td>
        </tr>
        <tr>
          <th scope="row">Switch Pro</th>
          <td>SYNC on the top edge</td>
          <td>The player lights run</td>
        </tr>
        <tr>
          <th scope="row">Steam Controller (2026)</th>
          <td>B + R1 + Steam, until the second chime</td>
          <td>Double blue blinks</td>
        </tr>
      </tbody>
    </table>
    <p>
      The combinations come from <a :href="DUALSENSE" target="_blank" rel="noreferrer">PlayStation</a> (<a :href="DUALSHOCK" target="_blank" rel="noreferrer">PS4</a>),
      <a :href="XBOX" target="_blank" rel="noreferrer">Xbox</a>, <a :href="SWITCH_PRO" target="_blank" rel="noreferrer">Nintendo</a> and <a :href="STEAM_CONTROLLER" target="_blank" rel="noreferrer">Valve</a>. Their pages
      describe consoles and PCs. The button on the controller is the same for the Deck.
    </p>

    <h2>PS5 controller</h2>
    <p>
      A DualSense that is still on, or plugged in, does not enter pairing mode. Check that first when it never appears in the list. Hold PS until the lights are off, pull the cable, then hold
      <strong>Create</strong> and <strong>PS</strong> together.
    </p>
    <p>
      The controller can remember up to four devices, so pairing it with the Deck does not have to cost you the PS5. To go back to the console, connect it to the PS5 with a USB cable and press PS. If it refuses to pair
      at all, <a :href="DUALSENSE_FIX" target="_blank" rel="noreferrer">PlayStation's reset</a> takes a pin and 5 seconds.
    </p>

    <h2>Xbox controller</h2>
    <p>
      First check that yours has Bluetooth. Look at the plastic around the Xbox button. If it belongs to the <strong>face</strong> of the controller, the pad has Bluetooth. If it belongs to the <strong>top</strong> part,
      where the bumpers are, it is an early Xbox One pad without it. That one only works with a cable here.
    </p>
    <p>
      Next comes the firmware. Valve writes that many Xbox controllers need an update before they work as expected with the Deck. The Xbox Accessories app does it on a console or a Windows PC, and there is no version for
      SteamOS. <a :href="XBOX_UPDATE" target="_blank" rel="noreferrer">Microsoft's update page</a> has the steps. On a PC, use a cable, because the app does not see a controller that is connected over Bluetooth.
    </p>
    <h3>It stopped working after a firmware update</h3>
    <p>
      Microsoft says its latest controller firmware can affect Bluetooth with some older devices that are not from Xbox, and it offers a way back. Open
      <a :href="XBOX_REVERT" target="_blank" rel="noreferrer">the firmware reversion page</a> on a Windows PC with the Xbox Accessories app installed and choose <strong>Check your controller's firmware</strong>. Use it
      only if the connection keeps failing. Some older controllers do not get the option.
    </p>

    <h2>Steam Controller: Bluetooth or Puck</h2>
    <p>
      The 2026 Steam Controller comes with a small USB receiver, the Puck. Valve calls it the fastest and most reliable connection. The Deck has one USB-C port, so the Puck makes sense on a dock and Bluetooth makes sense
      in your hands. The controller keeps both pairings. With the controller off, hold <strong>A + R1 + Steam</strong> to start it on the Puck and <strong>B + R1 + Steam</strong> to start it on Bluetooth.
    </p>

    <h2>Wired: cable, hub or dock</h2>
    <p>
      Any USB cable that carries data will do, and there is nothing to pair. Plugged straight into the Deck, the controller takes the charging port. A USB-C hub or dock with Power Delivery lets you play and charge at the
      same time.
    </p>

    <h2>The controller drops out or lags</h2>
    <p>Valve's <a :href="DOCKING" target="_blank" rel="noreferrer">docking guide</a> puts most of this down to radio noise. On a Deck that sits behind a TV, these help most:</p>
    <ul class="guide-steps">
      <li>Give the Deck a clear line of sight to where you sit.</li>
      <li>Use 5 GHz Wi-Fi or Ethernet. Bluetooth and 2.4 GHz Wi-Fi share the same band.</li>
      <li>Keep USB 3 drives, webcams and capture cards away from the Deck itself.</li>
      <li>Stop Steam from downloading updates while you play.</li>
    </ul>

    <h2>Connected, but the game ignores it</h2>
    <p>
      Some games listen to one gamepad only, and the Deck's own controls count as the first. Press STEAM, open <strong>Controller settings</strong>, choose <strong>Reorder Controllers</strong> and move the built-in
      controller down. To see if the buttons arrive at all, run <strong>Settings, Controller, Test Controller Inputs</strong>. A long press of B closes the test. The test is described in
      <a :href="BASICS" target="_blank" rel="noreferrer">Valve's troubleshooting guide</a>.
    </p>

    <h2>Related guides</h2>
    <p>
      To move the picture to a big screen, <NuxtLink to="/guides/steam-deck-tv">connect the Deck to a TV</NuxtLink>. For a keyboard or a mouse, see
      <NuxtLink to="/guides/steam-deck-keyboard">the keyboard guide</NuxtLink>. To play your PS5 on the Deck, use <NuxtLink to="/guides/steam-deck-chiaki">chiaki-ng</NuxtLink>. For Game Pass, there is the
      <NuxtLink to="/guides/steam-deck-xbox-cloud-gaming">Xbox Cloud Gaming guide</NuxtLink>. The button combos of the Deck itself are on the <NuxtLink to="/steam-deck-shortcuts">shortcuts cheat sheet</NuxtLink>.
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
