<script setup lang="ts">
const systems: { id: ScreenshotSystem; label: string }[] = [
  { id: "deck", label: "Steam Deck" },
  { id: "windows", label: "Windows PC" },
  { id: "mac", label: "Mac" },
];

const system = ref<ScreenshotSystem>("deck");
const profile = ref("");
const game = ref("");
const copied = ref("");

const account = computed(() => accountId(profile.value));
const app = computed(() => appId(game.value));
const profileNote = computed(() =>
  !profile.value.trim() || account.value
    ? ""
    : /\/id\//.test(profile.value)
      ? "A link with a custom name does not contain the number. Open Account details in Steam and copy the Steam ID at the top."
      : "That is not a Steam ID. It is a 17-digit number that starts with 7656119.",
);
const gameNote = computed(() => (!game.value.trim() || app.value ? "" : "Paste the game's store link or the number in it."));

const folder = computed(() => screenshotFolder(system.value, account.value, app.value));
const command = computed(() => (system.value === "windows" ? "" : copyCommand(system.value, account.value, app.value)));

async function copy(id: string, text: string) {
  try {
    await navigator.clipboard.writeText(text);
    copied.value = id;
    setTimeout(() => (copied.value = ""), 2000);
  } catch {
    copied.value = "";
  }
}
</script>

<template>
  <div class="shot">
    <fieldset>
      <legend>Where are you looking?</legend>
      <label v-for="s in systems" :key="s.id" class="shot-option"
        ><input v-model="system" type="radio" name="shot-system" :value="s.id" /><span>{{ s.label }}</span></label
      >
    </fieldset>
    <div class="shot-fields">
      <label>Steam ID or profile link <small>optional</small><input v-model="profile" type="text" spellcheck="false" placeholder="7656119..." /></label>
      <label>Game's store link <small>optional</small><input v-model="game" type="text" spellcheck="false" placeholder="store.steampowered.com/app/620" /></label>
    </div>
    <p v-if="profileNote" class="shot-note" role="status">{{ profileNote }}</p>
    <p v-if="gameNote" class="shot-note" role="status">{{ gameNote }}</p>

    <h3>Folder</h3>
    <pre class="guide-code"><code>{{ folder }}</code></pre>
    <button type="button" @click="copy('folder', folder)">{{ copied === "folder" ? "Copied" : "Copy folder" }}</button>
    <p v-if="!account" class="shot-hint">The star stands for your account number. Most devices have a single folder there.</p>
    <template v-if="command">
      <h3>Copy the pictures to Pictures/Steam</h3>
      <pre class="guide-code"><code>{{ command }}</code></pre>
      <button type="button" @click="copy('command', command)">{{ copied === "command" ? "Copied" : "Copy command" }}</button>
    </template>
  </div>
</template>

<style scoped>
.shot {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.shot fieldset {
  margin: 0 0 12px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.shot legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.shot-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.shot-option input {
  position: absolute;
  opacity: 0;
}
.shot-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.shot-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.shot-option input:focus-visible + span,
.shot button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.shot-fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
}
.shot-fields label {
  font-weight: 600;
}
.shot-fields small {
  font-weight: 400;
  opacity: 0.75;
}
.shot-fields input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  margin-top: 6px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg-2);
  color: inherit;
  font: inherit;
  font-weight: 400;
}
.shot h3 {
  margin: 20px 0 8px;
}
.shot pre {
  margin: 0 0 10px;
}
.shot pre code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.shot button {
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.shot button:hover {
  border-color: var(--accent);
}
.shot-note {
  color: #ffb870;
}
.shot-hint {
  margin: 10px 0 0;
  opacity: 0.8;
}
@media (max-width: 640px) {
  .shot-fields {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
