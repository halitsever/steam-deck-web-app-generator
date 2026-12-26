<script setup lang="ts">
type Goal = "sell" | "bug" | "update" | "password" | "clean";
type State = "starts" | "stuck";

const goals: { id: Goal; label: string }[] = [
  { id: "sell", label: "I am selling it or giving it away" },
  { id: "bug", label: "Something is broken" },
  { id: "update", label: "It broke after an update" },
  { id: "password", label: "I forgot the sudo password" },
  { id: "clean", label: "I want a fresh start" },
];

const goal = ref<Goal>("sell");
const state = ref<State>("starts");

const answer = computed(() => {
  const settings = "Press STEAM and open Settings, System. Scroll down and select Factory Reset.";
  const menu = "Turn the Deck off by holding Power for 10 seconds, 16 on an OLED. Hold the ... button, press Power, and keep holding ... until the SteamOS menu opens.";
  const erase = "Choose ERASE USER DATA FROM DECK with the D-pad and press A.";
  const usb = "If the menu does not open or the reset fails, reinstall from a USB drive. The steps are further down.";
  const previous = "Choose the second entry, marked Previous, with the D-pad and press A.";
  const backup = "Back up saves that are not in Steam Cloud, and copy your screenshots.";
  const card = "Take out the microSD card.";

  if (goal.value === "update" || (goal.value === "bug" && state.value === "stuck"))
    return {
      name: "Go back to the previous SteamOS version",
      keeps: "Games, saves and settings stay",
      steps: [
        menu,
        previous,
        "If the Deck works again, install the next update from Settings, System when it comes out.",
        "Still broken? Then try Repair SteamOS from a USB drive, which tries to keep your games, before you erase anything.",
      ],
    };
  if (goal.value === "bug")
    return {
      name: "Reinstall SteamOS, keep your data",
      keeps: "Games and saves stay if you leave the user data switch off",
      steps: [
        "Restart the Deck and install any update first. That is often enough.",
        backup,
        `${settings} There are two switches: turn on the one that reinstalls SteamOS and turn off the one that clears user data.`,
        "Read both switches again before you confirm. Stay on Wi-Fi with the charger in.",
        "Bug still there? Run it again with user data switched on as well.",
      ],
    };
  if (goal.value === "password")
    return {
      name: "Set a new password, no reset needed",
      keeps: "Games, saves and files stay",
      steps: [
        "Connect a USB keyboard through a hub or dock.",
        "Hold the ... button, press Power and choose the third entry, Current + Boot Menu.",
        "Add systemd.debug_shell to the boot line, start the Deck and run passwd deck. Our sudo password guide has every step.",
        "No keyboard to be found? Only then use Factory Reset in Settings, after a backup.",
      ],
    };
  const seller = goal.value === "sell";
  const first = [card, ...(seller ? [] : [backup])];
  const last = seller
    ? ["Stop when you see the language screen. The next owner takes it from there.", "On your own phone or PC, open Steam Guard in your account settings and remove the Deck from your authorized devices."]
    : ["Sign in, put the card back and install your games again."];
  return {
    name: state.value === "starts" ? "Factory Reset in Settings" : "Erase user data from the SteamOS menu",
    keeps: "Everything on the internal drive is deleted",
    steps:
      state.value === "starts"
        ? [...first, `${settings} Turn on the switch that clears user data.`, "Confirm, keep the charger in and wait until the Deck has restarted.", ...last]
        : [...first, menu, erase, ...last, usb],
  };
});
</script>

<template>
  <div class="reset">
    <fieldset>
      <legend>Why do you want to reset it?</legend>
      <label v-for="g in goals" :key="g.id" class="reset-option"
        ><input v-model="goal" type="radio" name="reset-goal" :value="g.id" /><span>{{ g.label }}</span></label
      >
    </fieldset>
    <fieldset>
      <legend>Does the Deck still start?</legend>
      <label class="reset-option"><input v-model="state" type="radio" name="reset-state" value="starts" /><span>Yes</span></label>
      <label class="reset-option"><input v-model="state" type="radio" name="reset-state" value="stuck" /><span>No, it hangs</span></label>
    </fieldset>
    <div class="reset-answer" aria-live="polite">
      <h3>{{ answer.name }}</h3>
      <p>{{ answer.keeps }}.</p>
      <ol>
        <li v-for="step in answer.steps" :key="step">{{ step }}</li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.reset {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.reset fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.reset legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.reset-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.reset-option input {
  position: absolute;
  opacity: 0;
}
.reset-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.reset-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.reset-option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.reset-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.reset-answer h3 {
  margin: 0 0 4px;
}
.reset-answer p {
  margin: 0 0 12px;
}
.reset-answer ol {
  margin: 0;
  padding-left: 1.4em;
}
.reset-answer li {
  margin-bottom: 10px;
}
</style>
