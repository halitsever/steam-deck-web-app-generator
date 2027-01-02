<script setup lang="ts">
const problems = [
  {
    id: "stops",
    label: "Sunshine stops after a few seconds",
    name: "Replace the store version of the plugin",
    note: "Version 2025.10.27 from the Decky store can't run Sunshine 2026.906 or newer",
    steps: [
      "Uninstall Decky Sunshine in Decky. Sunshine and your paired devices stay.",
      "Install the plugin from the link in the setup steps above.",
      "Open it and press Start Sunshine. The status should stay on Running.",
    ],
    code: "",
  },
  {
    id: "pair",
    label: "Pair Client is grey or does nothing",
    name: "Check the version, then the login",
    note: "The button needs a running Sunshine and a plugin that is logged in",
    steps: [
      "Is the status Running? If not, choose the first problem in this list.",
      "Does the plugin ask you to log in, and you don't know the password? Set a new one in Konsole with the command below. Put your own name and password in it, then type the same two into the plugin.",
      "Start pairing in Moonlight again and open Pair Client. Your device shows up in the list with its IP address.",
      "An old request in the way? Press Delete request and try again.",
    ],
    code: "sudo -i flatpak run dev.lizardbyte.app.Sunshine --creds NAME PASSWORD",
  },
  {
    id: "black",
    label: "Black picture, but I hear sound",
    name: "Turn on Force Composite",
    note: "A bug in Sunshine 2026.906 and newer. It does not happen every time",
    steps: [
      "Close the stream in Moonlight and connect again. That alone often works.",
      "In the plugin, turn Fix image when docked off. It would undo the next steps.",
      "Open Settings, System and turn on Enable Developer Mode.",
      "Open Developer at the bottom of the list and turn on Force Composite. Connect again.",
    ],
    code: "",
  },
  {
    id: "noise",
    label: "The picture is garbled",
    name: "Switch Sunshine to another encoder",
    note: "Sunshine picks a video encoder that the Deck's chip can't handle",
    steps: ["Open Konsole in Desktop Mode and run the command below. It adds one line to Sunshine's settings, so run it only once.", "In the plugin, press Stop Sunshine and then Start Sunshine."],
    code: 'echo "encoder = vaapi" | sudo tee -a /root/.var/app/dev.lizardbyte.app.Sunshine/config/sunshine/sunshine.conf',
  },
  {
    id: "find",
    label: "Moonlight can't find the Deck",
    name: "Add the Deck by its IP address",
    note: "Both devices have to be on the same network, not on a guest Wi-Fi",
    steps: ["Check that the plugin says Running.", "On the Deck, open Settings, Internet, your network, and read the IP address in the details.", "In Moonlight, press the plus button or Add PC and type that address."],
    code: "",
  },
  {
    id: "menus",
    label: "Steam's menus are missing in the stream",
    name: "Turn on Force Composite",
    note: "It can cost some speed. Turn it off again if games get slower",
    steps: ["Open Settings, System and turn on Enable Developer Mode.", "Open Developer and turn on Force Composite.", "Close the stream and connect again."],
    code: "",
  },
];

const current = ref("stops");
const answer = computed(() => problems.find((p) => p.id === current.value)!);
</script>

<template>
  <div class="sfix">
    <fieldset>
      <legend>What goes wrong?</legend>
      <label v-for="p in problems" :key="p.id" class="sfix-option"
        ><input v-model="current" type="radio" name="sunshine-problem" :value="p.id" /><span>{{ p.label }}</span></label
      >
    </fieldset>
    <div class="sfix-answer" aria-live="polite">
      <h3>{{ answer.name }}</h3>
      <p>{{ answer.note }}.</p>
      <ol>
        <li v-for="step in answer.steps" :key="step">{{ step }}</li>
      </ol>
      <pre v-if="answer.code"><code>{{ answer.code }}</code></pre>
    </div>
  </div>
</template>

<style scoped>
.sfix {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.sfix fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.sfix legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.sfix-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.sfix-option input {
  position: absolute;
  opacity: 0;
}
.sfix-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.sfix-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.sfix-option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.sfix-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.sfix-answer h3 {
  margin: 0 0 4px;
}
.sfix-answer p {
  margin: 0 0 12px;
}
.sfix-answer ol {
  margin: 0;
  padding-left: 1.4em;
}
.sfix-answer li {
  margin-bottom: 10px;
}
.sfix-answer pre {
  margin: 12px 0 0;
  padding: 12px;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
