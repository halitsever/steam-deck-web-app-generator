<script setup lang="ts">
const slots = [
  { id: "cover", label: "Cover", w: 600, h: 900 },
  { id: "wide", label: "Wide cover", w: 920, h: 430 },
  { id: "background", label: "Background", w: 1920, h: 620 },
  { id: "icon", label: "Icon", w: 256, h: 256 },
] as const;
type SlotId = (typeof slots)[number]["id"];

const picked = ref<SlotId>("cover");
const slot = computed(() => slots.find((s) => s.id === picked.value)!);
const image = shallowRef<HTMLImageElement | null>(null);
const error = ref("");
const fit = ref<"fill" | "whole">("fill");
const x = ref(50);
const y = ref(50);
const zoom = ref(100);
const color = ref("#1b4d6b");
const title = ref("My website");
const canvas = ref<HTMLCanvasElement | null>(null);

function onFile(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    // An SVG without a size reports 0 and cannot be cropped
    if (!img.naturalWidth) return void (error.value = "This file has no size of its own. Save it as a PNG first.");
    error.value = "";
    title.value = "";
    x.value = y.value = 50;
    zoom.value = 100;
    image.value = img;
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    error.value = "Your browser cannot open this file as an image. Try a PNG, JPG or WebP.";
  };
  img.src = url;
}

function draw() {
  const c = canvas.value;
  const ctx = c?.getContext("2d");
  if (!c || !ctx) return;
  const { w, h } = slot.value;
  c.width = w;
  c.height = h;
  ctx.fillStyle = color.value;
  ctx.fillRect(0, 0, w, h);
  const img = image.value;
  if (img) {
    const ratios = [w / img.naturalWidth, h / img.naturalHeight];
    const scale = (fit.value === "fill" ? Math.max(...ratios) : Math.min(...ratios)) * (zoom.value / 100);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, ((w - dw) * x.value) / 100, ((h - dh) * y.value) / 100, dw, dh);
  }
  const text = title.value.trim();
  if (text) {
    // Shrinks long names until they fit
    let size = Math.min(w, h) * 0.24;
    const font = () => (ctx.font = `800 ${size}px Manrope, system-ui, sans-serif`);
    font();
    while (ctx.measureText(text).width > w * 0.86 && size > 10) {
      size -= 2;
      font();
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = size * 0.25;
    ctx.fillStyle = "#fff";
    ctx.fillText(text, w / 2, h / 2);
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
  }
}

function download() {
  canvas.value?.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `steam-${slot.value.id}-${slot.value.w}x${slot.value.h}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, "image/png");
}

onMounted(() => {
  draw();
  document.fonts?.ready.then(draw);
});
watch([picked, image, fit, x, y, zoom, color, title], draw, { flush: "post" });
</script>

<template>
  <div class="art">
    <fieldset>
      <legend>Which image?</legend>
      <label v-for="s in slots" :key="s.id" class="art-option"
        ><input v-model="picked" type="radio" name="art-slot" :value="s.id" /><span>{{ s.label }}</span></label
      >
    </fieldset>

    <div class="art-body">
      <div class="art-controls">
        <label class="art-field"
          >Your picture
          <input type="file" accept="image/*" @change="onFile" />
        </label>
        <p v-if="error" class="art-error" role="alert">{{ error }}</p>
        <template v-if="image">
          <label class="art-field"
            >Fit
            <select v-model="fit">
              <option value="fill">Fill the frame, cut the edges</option>
              <option value="whole">Show the whole picture</option>
            </select>
          </label>
          <label class="art-field">Left to right <input v-model.number="x" type="range" min="0" max="100" /></label>
          <label class="art-field">Top to bottom <input v-model.number="y" type="range" min="0" max="100" /></label>
          <label class="art-field">Zoom <input v-model.number="zoom" type="range" min="50" max="300" /></label>
        </template>
        <label class="art-field">Name on the image <input v-model="title" type="text" maxlength="40" placeholder="Leave empty for none" /></label>
        <label class="art-field art-color">Background color <input v-model="color" type="color" /></label>
      </div>
      <div class="art-preview">
        <canvas ref="canvas" role="img" :aria-label="`Preview of the ${slot.label.toLowerCase()}, ${slot.w} by ${slot.h} pixels`" :class="`art-${slot.id}`" />
        <p>{{ slot.w }} x {{ slot.h }} px</p>
        <button type="button" class="art-save" @click="download">Download PNG</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.art {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-1);
}
.art fieldset {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  min-width: 0;
}
.art legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.art-option {
  position: relative;
  display: inline-block;
  margin: 0 8px 8px 0;
  cursor: pointer;
}
.art-option input {
  position: absolute;
  opacity: 0;
}
.art-option span {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
}
.art-option input:checked + span {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.art-option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.art-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
}
.art-field {
  display: block;
  margin-bottom: 14px;
  font-weight: 600;
}
.art-field input:not([type="color"]),
.art-field select {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  margin-top: 6px;
  color: inherit;
  font: inherit;
  font-weight: 400;
}
.art-field input[type="text"],
.art-field select {
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg-2);
}
.art-field input[type="range"] {
  min-height: 32px;
  accent-color: var(--accent);
}
.art-color {
  display: flex;
  align-items: center;
  gap: 12px;
}
.art-color input {
  width: 56px;
  height: 44px;
  padding: 2px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: none;
}
.art-error {
  color: #ff8f85;
}
.art-preview canvas {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}
.art-preview .art-cover {
  width: 220px;
}
.art-preview .art-icon {
  width: 128px;
}
.art-preview p {
  margin: 10px 0;
}
.art-save {
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 10px;
  background: var(--accent);
  color: #04121c;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.art-save:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
@media (max-width: 700px) {
  .art-body {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
