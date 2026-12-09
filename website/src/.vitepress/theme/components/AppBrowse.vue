<script setup lang="ts">
import covers from './covers.json'
import { I } from './icons'

/** BrowseScreen (manga, default list layout): AppTopBar "Browse" · filter + sort row · BookRows · bottom bar. */
const C = covers as Record<string, { title: string, cover: string }[]>
const rows = [
  { ...C.manga[4], line: '1997 · Ongoing · 9.2 · 1.2M follows', desc: 'Gol D. Roger was known as the Pirate King, the strongest and most infamous being to have sailed the Grand Line.' },
  { ...C.manga[1], line: '2018 · Completed · 8.9 · 980K follows', desc: 'Ten years ago, a gate opened between our world and another. Sung Jinwoo is the weakest hunter of them all.' },
  { ...C.manga[3], line: '1989 · Ongoing · 9.4 · 640K follows', desc: 'Guts, a former mercenary now known as the Black Swordsman, is out for revenge.' },
  { ...C.manga[2], line: '2018 · Completed · 8.7 · 870K follows', desc: 'Yuji Itadori swallows a cursed finger and becomes host to Ryomen Sukuna.' },
  { ...C.manga[5], line: '2009 · Completed · 9.0 · 910K follows', desc: 'Humanity lives behind enormous walls that protect it from the Titans.' },
]
</script>

<template>
  <div class="app">
    <header class="bar">
      <b class="title">Browse</b>
      <svg class="ic" viewBox="0 0 24 24"><path :d="I.search" /></svg>
      <span class="avatar"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#f3e9d2" /><circle cx="14" cy="17" r="2.6" fill="#000" /><circle cx="26" cy="17" r="2.6" fill="#000" /><path d="M13 24.5q7 6.5 14 0" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round" /></svg></span>
    </header>
    <div class="tools">
      <svg viewBox="0 0 24 24"><path :d="I.tune" /></svg>
      <span class="sp" />
      <span class="sort">Popularity<svg viewBox="0 0 24 24"><path :d="I.arrowDown" /></svg></span>
    </div>
    <div class="list">
      <div v-for="r in rows" :key="r.cover" class="row">
        <img :src="r.cover" alt="" loading="lazy">
        <div class="tx">
          <b>{{ r.title }}</b>
          <span class="ln">{{ r.line }}</span>
          <span class="ds">{{ r.desc }}</span>
        </div>
      </div>
    </div>
    <nav class="nav">
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.homeO" /></svg><i>Home</i></span>
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.exploreF" /></svg><b>Browse</b></span>
      <span class="mode"><span class="circle">M</span></span>
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.libraryO" /></svg><i>Library</i></span>
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.history" /></svg><i>History</i></span>
    </nav>
  </div>
</template>

<style scoped>
.app { position: absolute; inset: 0; display: flex; flex-direction: column; background: #000; color: #f3e9d2; --d: var(--dp); line-height: 1.25; }
.bar { flex: none; display: flex; align-items: center; height: calc(56 * var(--d)); padding: 0 calc(12 * var(--d)) 0 calc(16 * var(--d)); }
.title { flex: 1; font-size: calc(22 * var(--d)); font-weight: 700; }
.ic { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; margin: 0 calc(12 * var(--d)); }
.avatar { width: calc(34 * var(--d)); height: calc(34 * var(--d)); margin-left: calc(4 * var(--d)); }
.avatar svg { width: 100%; height: 100%; display: block; }
.tools { flex: none; display: flex; align-items: center; height: calc(48 * var(--d)); padding: 0 calc(16 * var(--d)) 0 calc(20 * var(--d)); }
.tools > svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; }
.sp { flex: 1; }
.sort { display: inline-flex; align-items: center; font-size: calc(14 * var(--d)); font-weight: 700; }
.sort svg { width: calc(18 * var(--d)); height: calc(18 * var(--d)); fill: #f3e9d2; margin-left: calc(2 * var(--d)); }
.list { flex: 1; min-height: 0; overflow: hidden; }
.row { display: flex; padding: calc(8 * var(--d)) calc(16 * var(--d)); }
.row img { width: calc(84 * var(--d)); height: calc(126 * var(--d)); object-fit: cover; border-radius: calc(2 * var(--d)); flex: none; }
.tx { min-width: 0; display: flex; flex-direction: column; gap: calc(4 * var(--d)); padding-left: calc(14 * var(--d)); }
.tx b { font-size: calc(16 * var(--d)); line-height: calc(22 * var(--d)); font-weight: 700; min-height: calc(44 * var(--d)); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.ln { font-size: calc(12 * var(--d)); line-height: calc(16 * var(--d)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ds { font-size: calc(12 * var(--d)); line-height: calc(16 * var(--d)); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.nav { flex: none; position: relative; display: grid; grid-template-columns: 1fr 1fr calc(64 * var(--d)) 1fr 1fr; align-items: center; height: calc(60 * var(--d)); margin-top: calc(12 * var(--d)); padding-bottom: calc(20 * var(--d)); box-sizing: content-box; background: #000; }
.tab { display: flex; flex-direction: column; align-items: center; gap: calc(2 * var(--d)); }
.tab svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; }
.tab b, .tab i { font-style: normal; font-size: calc(11 * var(--d)); line-height: 1.2; }
.tab b { font-weight: 700; }
.tab i { font-weight: 500; }
.mode { position: relative; height: 100%; }
.circle { position: absolute; left: 50%; top: calc(-12 * var(--d)); transform: translateX(-50%); display: grid; place-items: center; width: calc(44 * var(--d)); height: calc(44 * var(--d)); border-radius: 50%; background: #f3e9d2; border: calc(2 * var(--d)) solid #000; box-sizing: border-box; font-size: calc(20 * var(--d)); font-weight: 700; color: #000; }
</style>
