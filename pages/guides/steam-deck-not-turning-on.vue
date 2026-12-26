<script setup lang="ts">
const BASICS = "https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28";
const RECOVERY = "https://help.steampowered.com/en/faqs/view/1B71-EDF2-EB6D-2BB3";
const REINSTALL = "https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227";
const SUPPORT_REPLY = "https://steamcommunity.com/app/1675200/discussions/0/4358995818048874100/";

type Model = "lcd" | "oled";
type Symptom = "dead" | "blinks" | "black" | "logo" | "update";

/** Hold times differ per model in Valve's troubleshooting guide. */
const HOLD: Record<Model, { short: number; long: number }> = { lcd: { short: 4, long: 10 }, oled: { short: 7, long: 16 } };

const symptoms: { id: Symptom; label: string }[] = [
  { id: "dead", label: "Nothing: no light, no sound" },
  { id: "blinks", label: "The light flashes, then nothing" },
  { id: "black", label: "Black screen, but sound or fan" },
  { id: "logo", label: "Stuck on the logo" },
  { id: "update", label: "Stuck on an update or shutdown" },
];

const model = ref<Model>("lcd");
const symptom = ref<Symptom>("logo");

const steps = computed(() => {
  const { short, long } = HOLD[model.value];
  const charge = "Plug the original charger straight into the Deck, not through a dock. Check that the light next to the port is on and wait 15 minutes.";
  const force = `Hold the power button for ${long} full seconds, even if the screen goes dark sooner. Let go, then press it once.`;
  const bios = "Turn it off again. Hold Volume +, press Power, and let go of Volume + at the chime. Choose Continue to boot.";
  const rollback = "Turn it off again. Hold the ... button, press Power, and keep holding ... until the SteamOS menu opens. Pick the entry marked Previous. Your games and saves stay.";
  const repair = "Boot from a USB drive with Valve's recovery image and choose Repair SteamOS, which tries to keep your games. Re-image wipes everything, so leave it for last.";
  const support = "Still the same? Open a ticket with Steam Support and list the steps you tried.";

  const plans: Record<Symptom, string[]> = {
    dead: [
      charge,
      "No light at all? Try another wall socket and another USB-C Power Delivery charger, and look into the port for dust.",
      model.value === "lcd"
        ? "New, or stored for months? An LCD Deck ships in a battery-saving mode and only wakes up on the charger. Press Power while it is plugged in."
        : "New out of the box? Hold Power for 7 seconds. An OLED Deck that you put in storage mode wakes up on the charger.",
      force,
      bios,
      support,
    ],
    blinks: ["A flashing light after you press Power means the battery is empty.", charge, "Turn it on while it is still plugged in.", force, support],
    black: [
      `Hold Power for ${short} seconds to force a restart. No change? Hold it for ${long} seconds, then press it once.`,
      bios,
      "Connect a TV or monitor with a USB-C hub or dock. If you get a picture there, the Deck itself is running.",
      "Reset the BIOS as Steam Support describes it: turn the Deck off, hold Volume - and ... together, press Power once. The light blinks. Leave it alone for 15 minutes.",
      support,
    ],
    logo: ["Unplug the dock, USB devices and the microSD card.", force, charge, bios, rollback, repair, support],
    update: [
      "Wait first. A BIOS or firmware update can take up to 15 minutes, with a black screen and a blinking light. Keep the charger in.",
      `Nothing moves after that? Hold Power for ${long} full seconds, then press it once.`,
      "If it starts, open Settings, System and install the update again on a stable Wi-Fi connection.",
      `If it does not start: ${rollback.charAt(0).toLowerCase()}${rollback.slice(1)}`,
      repair,
      support,
    ],
  };
  return plans[symptom.value];
});

const faq = [
  {
    q: "How long do I hold the power button to force restart a Steam Deck?",
    a: "4 seconds on an LCD model and 7 seconds on an OLED. If the Deck stays unresponsive, Valve says to hold it for a full 10 seconds on LCD or 16 seconds on OLED.",
  },
  {
    q: "Why is my Steam Deck stuck on the logo?",
    a: "The hardware has started but SteamOS has not finished loading. After an update or a battery that ran empty, the current system version may be damaged. Hold the ... button while you press Power and start the previous version from the menu. Games and saves stay.",
  },
  {
    q: "Why is the light on but my Steam Deck is not turning on?",
    a: "A steady light only means that it is getting power. If the light flashes after you press Power, the battery is empty and needs at least 15 minutes. If it charges normally and the power button does nothing, hold Volume + while you press Power and choose Continue.",
  },
  {
    q: "Will I lose my games if I repair SteamOS?",
    a: "Starting the previous version keeps your games and saves. Repair SteamOS reinstalls the system and tries to keep them. Factory Reset, Erase user data and Re-image delete everything on the internal drive.",
  },
  {
    q: "Why is my Steam Deck stuck on the logo after an SSD upgrade?",
    a: "A new drive is empty, so there is no SteamOS to load until you install it from the USB recovery drive with Wipe Device & Install SteamOS. If you copied the old drive instead, turn the Deck off and check that the new one is seated properly.",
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
    seo-title="Steam Deck Not Turning On or Stuck on Logo: How to Fix It"
    description="Steam Deck not turning on, black, or stuck on the logo? Pick what you see and get the steps for LCD or OLED, starting with those that keep your games."
    heading="Steam Deck not turning on or stuck on the logo"
    eyebrow="STEAM DECK TROUBLESHOOTING"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Plug in the original charger, wait 15 minutes, then hold the power button for <strong>10 seconds</strong> on an LCD Deck or <strong>16 seconds</strong> on an OLED and press it once more. If the Deck stops at the
      logo after that, hold the <strong>...</strong> button while you press Power and start the previous SteamOS version. Your games stay.
    </p>

    <h2>Find the steps for your Deck</h2>
    <div class="fix-tool">
      <fieldset>
        <legend>What do you see?</legend>
        <label v-for="s in symptoms" :key="s.id" class="fix-option"
          ><input v-model="symptom" type="radio" name="fix-symptom" :value="s.id" /><span>{{ s.label }}</span></label
        >
      </fieldset>
      <fieldset>
        <legend>Which model?</legend>
        <label class="fix-option"><input v-model="model" type="radio" name="fix-model" value="lcd" /><span>LCD</span></label>
        <label class="fix-option"><input v-model="model" type="radio" name="fix-model" value="oled" /><span>OLED</span></label>
      </fieldset>
      <p class="fix-hint">Not sure? Only the OLED has an orange power button.</p>
      <ol class="fix-steps" aria-live="polite">
        <li v-for="step in steps" :key="step">{{ step }}</li>
      </ol>
    </div>
    <p>Stop as soon as the Deck starts normally. Nothing deletes your games before the last step with the USB drive.</p>

    <h2>Button combinations for a Deck that will not boot</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What it does</th>
          <th scope="col">What to press</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Force a restart</th>
          <td>Hold Power 4 seconds (LCD) or 7 seconds (OLED)</td>
        </tr>
        <tr>
          <th scope="row">Force it off when that fails</th>
          <td>Hold Power 10 seconds (LCD) or 16 seconds (OLED)</td>
        </tr>
        <tr>
          <th scope="row">BIOS menu and Boot Manager</th>
          <td>Off, then hold Volume + and press Power</td>
        </tr>
        <tr>
          <th scope="row">Previous SteamOS version</th>
          <td>Off, then hold ... and press Power</td>
        </tr>
        <tr>
          <th scope="row">BIOS reset</th>
          <td>Off, then hold Volume - and ... and press Power once</td>
        </tr>
      </tbody>
    </table>
    <p>
      The first four are in Valve's <a :href="BASICS" target="_blank" rel="noreferrer">troubleshooting guide</a> and <a :href="RECOVERY" target="_blank" rel="noreferrer">recovery guide</a>. The BIOS reset is not. It
      comes from a <a :href="SUPPORT_REPLY" target="_blank" rel="noreferrer">Steam Support reply</a> that an owner posted in April 2024.
    </p>

    <h2>What the charging light means</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Light next to the port</th>
          <th scope="col">Meaning</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Steady</th>
          <td>The Deck is getting power. It stays on when the battery is full.</td>
        </tr>
        <tr>
          <th scope="row">Dims after a few seconds</th>
          <td>Normal: 3 to 5 seconds on LCD, 15 on OLED.</td>
        </tr>
        <tr>
          <th scope="row">Flashes after you press Power</th>
          <td>The battery is empty. Charge for at least 15 minutes.</td>
        </tr>
        <tr>
          <th scope="row">Off while plugged in</th>
          <td>No power arrives. Try another socket, cable and charger.</td>
        </tr>
      </tbody>
    </table>
    <p>The Deck charges over USB Power Delivery. Chargers that only offer Quick Charge or another fast charging standard do not help.</p>

    <h2>Stuck on the logo: start the previous SteamOS version</h2>
    <p>SteamOS keeps the version you had before the last update. Starting it is the best fix for a Deck that hangs on the logo, because it does not touch your games or saves.</p>
    <ol class="guide-steps">
      <li>Plug in the charger. Hold <strong>Power</strong> for 10 seconds until the Deck is fully off, 16 on an OLED.</li>
      <li>Hold the <strong>...</strong> button, the one under the right trackpad, and press <strong>Power</strong>.</li>
      <li>Keep holding <strong>...</strong> until a menu named SteamOS appears.</li>
      <li>Choose the second entry from the top, marked <strong>Previous</strong>, with the D-pad and A.</li>
    </ol>
    <p>
      The same menu has <strong>Erase user data</strong>. That one removes your local files, so do not pick it by accident. Once the Deck runs again, open Settings, System and install the current update from a stable
      connection.
    </p>

    <h2>Black screen, but you hear sounds</h2>
    <p>
      If the trackpads tick and menus make noise, SteamOS is running and only the picture is missing. A TV or monitor on a USB-C hub tells you more: a picture there points at the built-in screen or the firmware that
      drives it. In the support case above, the owner had exactly this. A BIOS update followed by a BIOS reset brought the screen back without sending the Deck in.
    </p>
    <p>During a BIOS update or reset the screen stays black and the light blinks. Leave the charger connected and wait the full 15 minutes before you press anything.</p>

    <h2>Repair or reinstall SteamOS from a USB drive</h2>
    <p>
      Use this when the previous version hangs as well. You need another computer and a USB drive of at least 8 GB, which will be erased. The full instructions and the download are on
      <a :href="REINSTALL" target="_blank" rel="noreferrer">Valve's SteamOS installation page</a>.
    </p>
    <ol class="guide-steps">
      <li>Write the recovery image to the drive, with Rufus on Windows or Balena Etcher on macOS and Linux.</li>
      <li>Turn the Deck off and plug the drive in, with a USB-C adapter or hub if needed.</li>
      <li>Hold <strong>Volume +</strong>, press <strong>Power</strong>, and let go at the chime. Open <strong>Boot Manager</strong> and choose <strong>EFI USB Device</strong>.</li>
      <li>The screen goes dark for about a minute, then a desktop opens. Choose <strong>Repair SteamOS</strong> first.</li>
    </ol>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Option</th>
          <th scope="col">Your games and saves</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Previous SteamOS version</th>
          <td>Stay</td>
        </tr>
        <tr>
          <th scope="row">Repair SteamOS</th>
          <td>Valve tries to keep them, without a promise</td>
        </tr>
        <tr>
          <th scope="row">Factory Reset, Erase user data</th>
          <td>Deleted</td>
        </tr>
        <tr>
          <th scope="row">Re-image, Wipe Device</th>
          <td>Deleted, with any other system on the drive</td>
        </tr>
      </tbody>
    </table>

    <h2>When it is a repair case</h2>
    <p>
      No light with two different chargers, no BIOS menu, or a recovery drive that hangs too: the software steps are used up. Open a ticket with Steam Support and list what you tried and what the light does, so they can
      skip those steps. Do not open the Deck before that. Valve does not cover damage caused by opening it.
    </p>

    <h2>Related guides</h2>
    <p>
      The <NuxtLink to="/steam-deck-shortcuts">Steam Deck shortcuts cheat sheet</NuxtLink> prints the everyday button combos on one page. If the Deck starts and only the desktop gives you trouble, see the
      <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink>. Want to erase it on purpose? See <NuxtLink to="/guides/steam-deck-factory-reset">how to factory reset a Steam Deck</NuxtLink>.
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
