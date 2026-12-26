<script setup lang="ts">
import { CARD_SIZES, GAMES, cardName, copyTime, smallestCard, usableGb } from "~/utils/sd-card";

const picked = ref<string[]>(["Elden Ring", "Hades II", "Stardew Valley"]);
const extra = ref(0);
const size = ref(512);

const needed = computed(() => GAMES.filter((g) => picked.value.includes(g.name)).reduce((sum, g) => sum + g.gb, 0) + Math.max(0, Number(extra.value) || 0));
const free = computed(() => usableGb(size.value) - needed.value);
const best = computed(() => smallestCard(needed.value));
const gb = (n: number) => `${n < 10 ? Math.round(n * 10) / 10 : Math.round(n)} GB`;
const share = computed(() => Math.min(100, (needed.value / usableGb(size.value)) * 100));
</script>

<template>
  <div class="sd">
    <fieldset>
      <legend>Card size</legend>
      <label v-for="s in CARD_SIZES" :key="s" class="sd-option"
        ><input v-model="size" type="radio" name="sd-size" :value="s" /><span>{{ cardName(s) }}</span></label
      >
    </fieldset>
    <fieldset>
      <legend>Games you want on it</legend>
      <label v-for="g in GAMES" :key="g.name" class="sd-option"
        ><input v-model="picked" type="checkbox" :value="g.name" /><span
          >{{ g.name }} <small>{{ gb(g.gb) }}</small></span
        ></label
      >
    </fieldset>
    <label class="sd-extra">Everything else, in GB <input v-model.number="extra" type="number" min="0" step="10" inputmode="numeric" /></label>
    <div class="sd-answer" aria-live="polite">
      <div class="sd-bar" aria-hidden="true"><span :class="{ over: free < 0 }" :style="{ width: `${share}%` }" /></div>
      <h3>{{ free >= 0 ? `Fits, with ${gb(free)} left` : `Too small by ${gb(-free)}` }}</h3>
      <p>
        Your games need {{ gb(needed) }}. A {{ cardName(size) }} card has about {{ usableGb(size) }} GB after formatting.
        <template v-if="best && best !== size">The smallest card that fits is {{ cardName(best) }}.</template>
        <template v-else-if="!best">That is more than one card can hold.</template>
      </p>
      <p v-if="needed >= 1">Copying it all takes at least {{ copyTime(needed) }}, because the slot stops at 104 MB/s. Expect more in practice.</p>
    </div>
  </div>
</template>

<style scoped>
.sd {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.sd fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.sd legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.sd-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.sd-option input {
  position: absolute;
  opacity: 0;
}
.sd-option span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.sd-option small {
  opacity: 0.75;
}
.sd-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.sd-option input:focus-visible + span,
.sd-extra input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.sd-extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  font-weight: 600;
}
.sd-extra input {
  width: 110px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
}
.sd-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.sd-bar {
  height: 10px;
  margin-bottom: 14px;
  overflow: hidden;
  border-radius: 5px;
  background: var(--line-strong);
}
.sd-bar span {
  display: block;
  height: 100%;
  background: var(--accent);
}
.sd-bar .over {
  background: #e5484d;
}
.sd-answer h3 {
  margin: 0 0 6px;
}
.sd-answer p {
  margin: 0 0 8px;
}
</style>
