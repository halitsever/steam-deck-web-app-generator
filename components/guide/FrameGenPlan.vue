<script setup lang="ts">
import { frameGenAdvice, pickFrameGen } from "~/utils/frame-gen";

const SCREENS = [
  { refresh: 60, label: "Steam Deck LCD (60 Hz)" },
  { refresh: 90, label: "Steam Deck OLED (90 Hz)" },
  { refresh: 120, label: "TV or monitor at 120 Hz" },
];

const refresh = ref(60);
const fps = ref(35);
const plan = computed(() => pickFrameGen(refresh.value, fps.value));
const advice = computed(() => frameGenAdvice(refresh.value, fps.value));
</script>

<template>
  <div class="fg">
    <fieldset>
      <legend>Your screen</legend>
      <label v-for="s in SCREENS" :key="s.refresh" class="fg-option"
        ><input v-model="refresh" type="radio" name="fg-screen" :value="s.refresh" /><span>{{ s.label }}</span></label
      >
    </fieldset>
    <label class="fg-fps" for="fg-fps"
      >FPS the game holds in busy scenes, without frame generation: <strong>{{ fps }}</strong></label
    >
    <input id="fg-fps" v-model.number="fps" type="range" min="10" max="120" step="1" />
    <div class="fg-result" aria-live="polite">
      <p v-if="advice === 'unneeded'"><strong>Leave it off.</strong> The game already fills this screen with real frames.</p>
      <template v-else-if="plan">
        <p class="fg-main">
          <span
            >FPS multiplier <strong>{{ plan.multiplier }}x</strong></span
          >
          <span
            >Base FPS Cap <strong>{{ plan.cap }}</strong></span
          >
          <span
            >You see <strong>{{ plan.refresh }}</strong></span
          >
        </p>
        <p v-if="advice === 'trade'">You give up real frames for this: the game drops from about {{ fps }} to {{ plan.cap }}. Motion looks smoother, but the controls feel slower than now. Try both.</p>
        <p v-else-if="advice === 'slow'">It fits the screen, but {{ plan.cap }} real frames react slowly. Lower the game's settings until it holds 30, then come back.</p>
        <p v-else>Frame generation takes some GPU power. If the game no longer holds {{ plan.cap }} with it on, lower Flow Scale or turn on Performance Mode.</p>
      </template>
      <p v-else><strong>Too slow for frame generation.</strong> Lower the resolution and settings of the game first.</p>
    </div>
  </div>
</template>

<style scoped>
.fg {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.fg fieldset {
  margin: 0 0 12px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.fg legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.fg-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.fg-option input {
  position: absolute;
  opacity: 0;
}
.fg-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.fg-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.fg-option input:focus-visible + span,
#fg-fps:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.fg-fps {
  display: block;
}
#fg-fps {
  width: 100%;
  height: 44px;
  accent-color: var(--accent);
}
.fg-result {
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.fg-result p {
  margin: 0;
}
.fg-main {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 24px;
  margin-bottom: 8px !important;
  font-size: 1.1em;
}
.fg-main strong {
  color: var(--accent);
}
</style>
