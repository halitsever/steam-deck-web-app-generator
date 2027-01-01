<script setup lang="ts">
import { extensions, readGames, shortcuts, zip, type Platform, type ShortcutFile } from "~/utils/steam-shortcut";

const platforms: { id: Platform; label: string; put: string }[] = [
  { id: "windows", label: "Windows", put: "Put the file on your desktop, or in the folder that opens with Win + R and shell:programs to see it in the Start menu." },
  {
    id: "linux",
    label: "Steam Deck, Linux",
    put: "Put the file in ~/Desktop, or in ~/.local/share/applications to see it in the application menu. If the desktop refuses to start it, allow executing it in the file's Properties.",
  },
  { id: "mac", label: "Mac", put: "Put the file on your desktop or drag it to the right side of the Dock." },
  { id: "esde", label: "ES-DE on Android", put: "Put the file in the steam folder inside your ROMs folder and restart ES-DE. It holds only the app ID." },
  { id: "cocoon", label: "Cocoon", put: "Put the file in the folder you added to Cocoon for the Steam platform and scan it again." },
];

const input = ref("");
const platform = ref<Platform>("windows");
const chosen = computed(() => platforms.find((p) => p.id === platform.value)!);
const result = computed(() => readGames(input.value));
const files = computed(() => shortcuts(result.value.games, platform.value));

function save(name: string, data: BlobPart, type: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([data], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}
// A text type would make some browsers add .txt to the name.
const saveOne = (file: ShortcutFile) => save(file.name, file.content, "application/octet-stream");
const saveAll = () => save(`steam-shortcuts-${platform.value}.zip`, zip(files.value), "application/zip");
</script>

<template>
  <section class="ssg" aria-label="Steam shortcut generator">
    <label class="ssg-label" for="ssg-games">Steam store links or app IDs, one per line</label>
    <textarea
      id="ssg-games"
      v-model="input"
      rows="4"
      spellcheck="false"
      autocapitalize="off"
      autocomplete="off"
      placeholder="https://store.steampowered.com/app/620/Portal_2/
251570, 7 Days to Die"
    />
    <p class="ssg-hint">
      <button type="button" class="ssg-link" @click="input = 'https://store.steampowered.com/app/620/Portal_2/\n251570, 7 Days to Die'">Fill in two examples</button>
    </p>

    <fieldset>
      <legend>Where do you want the shortcut?</legend>
      <label v-for="p in platforms" :key="p.id" class="ssg-option">
        <input v-model="platform" type="radio" name="ssg-platform" :value="p.id" />
        <span>{{ p.label }}</span>
      </label>
    </fieldset>

    <div aria-live="polite">
      <p v-for="line in result.bad" :key="line" class="ssg-bad">No app ID in "{{ line }}". Paste the game's store page, or write the ID, a comma and the name.</p>
      <template v-if="files.length">
        <h3>{{ files.length === 1 ? "Your shortcut" : `Your ${files.length} shortcuts` }}</h3>
        <ul class="ssg-files">
          <li v-for="file in files" :key="file.name">
            <span>{{ file.name }}</span>
            <button type="button" :aria-label="`Download ${file.name}`" @click="saveOne(file)">Download</button>
          </li>
        </ul>
        <button v-if="files.length > 1" type="button" class="ssg-all" @click="saveAll">Download all as ZIP</button>
        <p class="ssg-hint">{{ chosen.put }}</p>
        <details>
          <summary>What is in the .{{ extensions[platform] }} file</summary>
          <pre class="guide-code"><code>{{ files[0]!.content }}</code></pre>
        </details>
      </template>
    </div>
  </section>
</template>

<style scoped>
.ssg {
  margin: 24px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
}
.ssg-label,
.ssg legend {
  display: block;
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.ssg fieldset {
  margin: 16px 0 0;
  padding: 0;
  border: 0;
}
.ssg textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg-2);
  color: inherit;
  font: inherit;
  line-height: 1.5;
  overflow-wrap: anywhere;
  resize: vertical;
}
.ssg-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.ssg-option input {
  position: absolute;
  opacity: 0;
}
.ssg-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.ssg-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.ssg-option input:focus-visible + span,
.ssg textarea:focus-visible,
.ssg summary:focus-visible,
.ssg button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.ssg h3 {
  margin: 16px 0 8px;
}
.ssg .ssg-files {
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}
.ssg-files li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0;
  padding: 8px 0;
  border-bottom: 1px solid var(--line);
}
.ssg-files span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.ssg button {
  flex: none;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.ssg button:hover {
  border-color: var(--accent);
}
.ssg .ssg-all {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.ssg .ssg-link {
  min-height: 0;
  padding: 4px 0;
  border: 0;
  text-decoration: underline;
}
.ssg-hint {
  margin: 10px 0 0;
  opacity: 0.85;
}
.ssg .ssg-bad {
  margin: 10px 0 0;
  color: #ffb870;
  overflow-wrap: anywhere;
}
.ssg details {
  margin-top: 12px;
}
.ssg summary {
  cursor: pointer;
}
.ssg pre code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
