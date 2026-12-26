<script setup lang="ts">
import { minecraftRoute, type Copy, type Friends } from "~/utils/minecraft-route";

const copies: { id: Copy; label: string }[] = [
  { id: "pc", label: "On PC (Java or Bedrock)" },
  { id: "android", label: "On Android" },
  { id: "none", label: "Only on a console, or not yet" },
];
const groups: { id: Friends; label: string }[] = [
  { id: "bedrock", label: "Friends on console or phone" },
  { id: "java", label: "Friends on Java" },
  { id: "alone", label: "Mostly alone" },
];
const copy = ref<Copy>("pc");
const friends = ref<Friends>("alone");
const route = computed(() => minecraftRoute(copy.value, friends.value));
</script>

<template>
  <div class="mc">
    <fieldset>
      <legend>Where do you own Minecraft?</legend>
      <label v-for="c in copies" :key="c.id" class="mc-option"
        ><input v-model="copy" type="radio" name="mc-copy" :value="c.id" /><span>{{ c.label }}</span></label
      >
    </fieldset>
    <fieldset>
      <legend>Who do you play with?</legend>
      <label v-for="g in groups" :key="g.id" class="mc-option"
        ><input v-model="friends" type="radio" name="mc-friends" :value="g.id" /><span>{{ g.label }}</span></label
      >
    </fieldset>
    <div class="mc-answer" aria-live="polite">
      <h3>{{ route.name }}</h3>
      <p>{{ route.why }}</p>
      <ol>
        <li v-for="step in route.steps" :key="step">{{ step }}</li>
      </ol>
      <p><a :href="`#${route.anchor}`">Full steps below</a></p>
    </div>
  </div>
</template>

<style scoped>
.mc {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.mc fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.mc legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.mc-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.mc-option input {
  position: absolute;
  opacity: 0;
}
.mc-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.mc-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.mc-option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.mc-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.mc-answer h3 {
  margin: 0 0 4px;
}
.mc-answer p {
  margin: 0 0 12px;
}
.mc-answer ol {
  margin: 0;
  padding-left: 1.4em;
}
.mc-answer li {
  margin-bottom: 10px;
}
</style>
