<script setup lang="ts">
/** A slim modern phone (Galaxy S26-like: 19.5:9, thin even bezels, centred punch-hole). */
withDefaults(defineProps<{ width?: number, time?: string }>(), { width: 270, time: '9:41' })
</script>

<template>
  <div class="phone" :style="{ '--pw-prop': `${width}px` }">
    <span class="btn vol" aria-hidden="true" />
    <span class="btn pow" aria-hidden="true" />
    <div class="screen">
      <div class="status"><span class="hole" aria-hidden="true" /></div>
      <div class="content"><slot /></div>
      <div class="gesture" aria-hidden="true" />
    </div>
  </div>
</template>

<style scoped>
.phone {
  --pw: var(--pw-prop, 270px);
  position: relative;
  width: var(--pw);
  aspect-ratio: 9 / 19.5;
  padding: calc(var(--pw) * 0.026);
  border-radius: calc(var(--pw) * 0.15);
  background: linear-gradient(145deg, #3a3a3c, #1c1c1e 35%, #0c0c0d 60%, #2c2c2e);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 40px 80px -30px rgba(0, 0, 0, 0.9);
  flex: none;
}
.phone::before {
  content: '';
  position: absolute;
  inset: calc(var(--pw) * 0.009);
  border-radius: calc(var(--pw) * 0.142);
  background: #000;
}
.btn { position: absolute; right: -2px; width: 3px; border-radius: 0 2px 2px 0; background: #2a2a2c; }
.vol { top: 20%; height: 12%; }
.pow { top: 35%; height: 7%; }
.screen {
  position: relative;
  height: 100%;
  border-radius: calc(var(--pw) * 0.125);
  overflow: hidden;
  background: #000;
  display: flex;
  flex-direction: column;
  font-size: calc(var(--pw) * 0.042);
  /* 1 Android dp (screen = 393 dp wide) */
  --dp: calc(var(--pw) * 0.00241);
  color: var(--s-text);
  isolation: isolate;
}
.status {
  position: relative;
  height: calc(var(--pw) * 0.11);
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 calc(var(--pw) * 0.075);
  font-size: calc(var(--pw) * 0.043);
  font-weight: 600;
  z-index: 3;
}
.hole {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(var(--pw) * 0.04);
  height: calc(var(--pw) * 0.04);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #0a0a0a;
  box-shadow: inset 0 0 0 1.5px #1d1d1f;
}
.icons { display: flex; align-items: center; gap: calc(var(--pw) * 0.012); }
.icons svg { width: calc(var(--pw) * 0.042); height: calc(var(--pw) * 0.042); fill: currentColor; }
.icons .bat { width: calc(var(--pw) * 0.07); }
.content { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }
.gesture {
  position: absolute;
  bottom: calc(var(--pw) * 0.018);
  left: 50%;
  width: 34%;
  height: calc(var(--pw) * 0.011);
  transform: translateX(-50%);
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.75);
  z-index: 4;
}
</style>
