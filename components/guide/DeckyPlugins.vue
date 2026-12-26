<script setup lang="ts">
import { GOALS, day, installs, isRecent, pickPlugins, type Goal } from "~/utils/decky-plugins";

const goal = ref<Goal>("look");
const recentOnly = ref(false);
const list = computed(() => pickPlugins(goal.value, recentOnly.value));
</script>

<template>
  <div class="dp">
    <fieldset>
      <legend>What do you want to change?</legend>
      <label v-for="g in GOALS" :key="g.id" class="dp-option"
        ><input v-model="goal" type="radio" name="dp-goal" :value="g.id" /><span>{{ g.label }}</span></label
      >
    </fieldset>
    <label class="dp-check"><input v-model="recentOnly" type="checkbox" /> Only plugins updated since December 16, 2026</label>
    <ul v-if="list.length" class="dp-list" aria-live="polite">
      <li v-for="p in list" :key="p.name">
        <strong>{{ p.name }}</strong>
        <span>{{ p.does }}</span>
        <small :class="{ recent: isRecent(p) }">{{ installs(p.installs) }} installs · updated {{ day(p.updated) }}</small>
      </li>
    </ul>
    <p v-else class="dp-none" aria-live="polite">None of the popular ones here has an update since then. Check the store again in a few days.</p>
  </div>
</template>

<style scoped>
.dp {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.dp fieldset {
  margin: 0 0 8px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.dp legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.dp-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.dp-option input {
  position: absolute;
  opacity: 0;
}
.dp-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.dp-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.dp-option input:focus-visible + span,
.dp-check input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.dp-check {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  cursor: pointer;
}
.dp-check input {
  width: 20px;
  height: 20px;
  flex: none;
  accent-color: var(--accent);
}
.dp-list {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}
.dp-list li {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 12px 0;
  border-top: 1px solid var(--line);
}
.dp-list small {
  opacity: 0.75;
}
.dp-list .recent {
  opacity: 1;
  color: var(--accent);
}
.dp-none {
  margin: 8px 0 0;
}
</style>
