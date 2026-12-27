<script setup lang="ts">
const problems = [
  {
    id: "boots",
    label: "It starts in Desktop Mode every time",
    name: "Turn off the start in Desktop Mode setting",
    note: "Your files and games are not touched",
    steps: [
      "Open Steam on the desktop and switch to Big Picture Mode from the View menu.",
      "Open Settings there and look for the option to start in Desktop Mode. Turn it off.",
      "Restart the Deck. It should start in Game Mode again.",
    ],
  },
  {
    id: "return",
    label: "Return to Gaming Mode does nothing",
    name: "Restart from the desktop",
    note: "Save open files first",
    steps: [
      "Open the application launcher at the left end of the taskbar and choose Restart.",
      "No launcher? Press Ctrl + Alt + T on a USB keyboard, or open Konsole, and run systemctl reboot.",
      "Nothing reacts? Hold Power for 10 seconds, or 16 on an OLED, then turn the Deck on.",
    ],
  },
  {
    id: "black",
    label: "Black screen with only a pointer",
    name: "Get back to Game Mode and update SteamOS",
    note: "Games and saves stay",
    steps: [
      "Hold Power for 10 seconds, or 16 on an OLED, until the Deck is off. Turn it on again.",
      "In Game Mode, open Settings, System and install every update.",
      "Try Switch to Desktop once more, with nothing plugged in.",
      "Did it begin right after an update? Start the previous SteamOS version from the ... boot menu and wait for the next release.",
    ],
  },
  {
    id: "dock",
    label: "The TV or monitor stays black",
    name: "Unplug the dock, then plug it back in",
    note: "Nothing is changed on the Deck",
    steps: [
      "Pull the dock cable out of the Deck and wait until the desktop shows on the Deck's own screen.",
      "Plug the dock back in. The monitor should come on.",
      "Still black on a TV? Restart the TV itself. That worked for owners of some Sony TVs.",
      "Next time, switch to the desktop first and dock the Deck after.",
    ],
  },
  {
    id: "loops",
    label: "Switch to Desktop throws me back to Game Mode",
    name: "Unplug everything and check the clock",
    note: "Games and saves stay",
    steps: [
      "Unplug the dock and all USB devices, then try Switch to Desktop again.",
      "Look at the date and time in Game Mode. In one report a wrong clock stopped the switch, after the owner had changed the system.",
      "Free some space if the internal drive is full, and install SteamOS updates.",
      "Do you use Decky Loader? Update it or turn it off, then try again.",
    ],
  },
];

const current = ref("boots");
const answer = computed(() => problems.find((p) => p.id === current.value)!);
</script>

<template>
  <div class="dfix">
    <fieldset>
      <legend>What happens on your Deck?</legend>
      <label v-for="p in problems" :key="p.id" class="dfix-option"
        ><input v-model="current" type="radio" name="desktop-problem" :value="p.id" /><span>{{ p.label }}</span></label
      >
    </fieldset>
    <div class="dfix-answer" aria-live="polite">
      <h3>{{ answer.name }}</h3>
      <p>{{ answer.note }}.</p>
      <ol>
        <li v-for="step in answer.steps" :key="step">{{ step }}</li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.dfix {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.dfix fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.dfix legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.dfix-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.dfix-option input {
  position: absolute;
  opacity: 0;
}
.dfix-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.dfix-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.dfix-option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.dfix-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.dfix-answer h3 {
  margin: 0 0 4px;
}
.dfix-answer p {
  margin: 0 0 12px;
}
.dfix-answer ol {
  margin: 0;
  padding-left: 1.4em;
}
.dfix-answer li {
  margin-bottom: 10px;
}
</style>
