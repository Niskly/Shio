<script setup lang="ts">
import covers from './covers.json'
import { I } from './icons'

/** ReaderScreen with the menu open: page (paged, fit), top bar, bottom bar "Ch. 61 · 42%". */
const C = covers as Record<string, { title: string, cover: string }[]>
const page = C.manga[3]
</script>

<template>
  <div class="app">
    <img class="page" :src="page.cover" alt="">
    <div class="top">
      <div class="row">
        <svg viewBox="0 0 24 24"><path :d="I.back" /></svg>
        <div class="tt"><b>{{ page.title }}</b><span>Chapter 61 · MangaDex</span></div>
        <svg viewBox="0 0 24 24"><path :d="I.settings" /></svg>
      </div>
      <div class="line" />
    </div>
    <div class="bottom">
      <div class="line" />
      <div class="row">
        <svg viewBox="0 0 24 24"><path :d="I.skipPrev" /></svg>
        <span class="mid"><svg viewBox="0 0 24 24"><path :d="I.listNum" /></svg>Ch. 61 · 42%</span>
        <svg viewBox="0 0 24 24"><path :d="I.skipNext" /></svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app { position: absolute; inset: 0; margin-top: calc(var(--pw) * -0.11); background: #000; color: #f3e9d2; overflow: hidden; --d: var(--dp); line-height: 1.25; }
.page { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); width: 100%; height: auto; }
.top, .bottom { position: absolute; left: 0; right: 0; background: #0e0e0e; }
.top { top: 0; padding-top: calc(var(--pw) * 0.11); }
.bottom { bottom: 0; padding-bottom: calc(20 * var(--d)); }
.line { height: calc(2 * var(--d)); background: #000; }
.row { display: flex; align-items: center; padding: calc(4 * var(--d)); }
.top .row { height: calc(56 * var(--d)); }
.row > svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; padding: calc(12 * var(--d)); box-sizing: content-box; flex: none; }
.tt { flex: 1; min-width: 0; display: flex; flex-direction: column; padding-right: calc(8 * var(--d)); }
.tt b { font-size: calc(16 * var(--d)); line-height: calc(24 * var(--d)); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tt span { font-size: calc(12 * var(--d)); line-height: calc(16 * var(--d)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bottom .row { padding: calc(6 * var(--d)) calc(4 * var(--d)); }
.mid { flex: 1; display: flex; align-items: center; justify-content: center; gap: calc(6 * var(--d)); padding: calc(8 * var(--d)) 0; font-size: calc(14 * var(--d)); font-weight: 700; }
.mid svg { width: calc(18 * var(--d)); height: calc(18 * var(--d)); fill: #f3e9d2; }
</style>
