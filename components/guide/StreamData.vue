<script setup lang="ts">
import { MONTHLY_HOURS, SCREENS, gbPerHour, pickStream } from "~/utils/geforce-now";

const screenId = ref("lcd");
const speed = ref<number | "">(50);
const hours = ref<number | "">(20);

const screen = computed(() => SCREENS.find((s) => s.id === screenId.value)!);
const stream = computed(() => pickStream(screen.value, Number(speed.value) || 0));
const played = computed(() => Math.max(0, Number(hours.value) || 0));
const perHour = computed(() => (stream.value ? gbPerHour(stream.value.mbps) : 0));
const round = (n: number) => (n < 20 ? Math.round(n * 10) / 10 : Math.round(n));
</script>

<template>
  <div class="gfn">
    <fieldset>
      <legend>Where you play</legend>
      <label v-for="s in SCREENS" :key="s.id" class="gfn-option"
        ><input v-model="screenId" type="radio" name="gfn-screen" :value="s.id" /><span>{{ s.label }}</span></label
      >
    </fieldset>
    <label class="gfn-extra">Your internet speed, Mbps <input v-model.number="speed" type="number" min="0" inputmode="decimal" /></label>
    <label class="gfn-extra">Hours you play a month <input v-model.number="hours" type="number" min="0" inputmode="numeric" /></label>
    <div class="gfn-answer" aria-live="polite">
      <template v-if="stream">
        <h3>{{ stream.stream }}, up to {{ round(perHour) }} GB an hour</h3>
        <p v-if="played">{{ played }} {{ played === 1 ? "hour" : "hours" }} a month is up to {{ round(perHour * played) }} GB. Leave about {{ stream.mbps }} Mbps free for the stream.</p>
        <p v-if="stream.ultimate">This needs the Ultimate membership.</p>
        <p v-else-if="stream.mbps < screen.mbps">Your screen can show more, but {{ screen.stream }} needs {{ screen.mbps }} Mbps<template v-if="screen.ultimate"> and the Ultimate membership</template>.</p>
        <p v-if="played > MONTHLY_HOURS">Paid plans include {{ MONTHLY_HOURS }} hours a month, so you would buy extra hours or continue on a basic rig.</p>
      </template>
      <template v-else>
        <h3>Too slow for GeForce NOW</h3>
        <p>NVIDIA's lowest figure is 15 Mbps, for HD at up to 60 FPS.</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.gfn {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.gfn fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.gfn legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.gfn-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.gfn-option input {
  position: absolute;
  opacity: 0;
}
.gfn-option span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.gfn-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.gfn-option input:focus-visible + span,
.gfn-extra input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.gfn-extra {
  justify-content: space-between;
  max-width: 420px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  font-weight: 600;
}
.gfn-extra input {
  width: 110px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
}
.gfn-answer {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.gfn-answer h3 {
  margin: 0 0 6px;
}
.gfn-answer p {
  margin: 0 0 8px;
}
</style>
