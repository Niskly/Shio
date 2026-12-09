<script setup lang="ts">
import covers from './covers.json'
import { I } from './icons'

/**
 * Comick series page (ComicDetailScreen): faint blurred cover, MangaInfoHeader (100×150 cover,
 * title, author, status, stats), ActionRow, description + tags, "Sources: All" header, ChapterItems.
 */
const C = covers as Record<string, { title: string, cover: string }[]>
const s = C.manga[0]
const chapters = [
  { n: 190, g: 'Asura Scans', t: '2h ago', dl: false, read: false },
  { n: 189, g: 'MangaDex', t: '1w ago', dl: true, read: false },
  { n: 188, g: 'Asura Scans', t: '2w ago', dl: true, read: false },
  { n: 187, g: 'Comick', t: '3w ago', dl: false, read: true },
  { n: 186, g: 'Asura Scans', t: '1mo ago', dl: false, read: true },
  { n: 185, g: 'MangaDex', t: '1mo ago', dl: false, read: true },
]
</script>

<template>
  <div class="app">
    <div class="head">
      <img class="bd" :src="s.cover" alt="">
      <div class="top">
        <svg viewBox="0 0 24 24"><path :d="I.back" /></svg>
        <span class="sp" />
        <svg viewBox="0 0 24 24"><path :d="I.dots" /></svg>
      </div>
      <div class="info">
        <img class="cover" :src="s.cover" alt="">
        <div class="meta">
          <b>{{ s.title }}</b>
          <span class="l"><svg viewBox="0 0 24 24"><path :d="I.person" /></svg>Tatsuki Fujimoto</span>
          <span class="l m"><svg viewBox="0 0 24 24"><path :d="I.schedule" /></svg>Ongoing • manga</span>
          <span class="l m">8.6 • 212K follows • 2018</span>
        </div>
      </div>
    </div>

    <div class="actions">
      <span class="on"><svg viewBox="0 0 24 24"><path :d="I.favorite" /></svg>Reading</span>
      <span class="on"><svg class="big" viewBox="0 0 24 24"><path :d="I.play" /></svg>Ch. 188</span>
      <span><svg viewBox="0 0 24 24"><path :d="I.public" /></svg>WebView</span>
      <span><svg viewBox="0 0 24 24"><path :d="I.share" /></svg>Share</span>
    </div>

    <div class="desc">
      <p>Denji is a teenage boy living with a Chainsaw Devil named Pochita. Due to the debt his father left behind, he has been living a rock-bottom life while repaying it.</p>
      <svg viewBox="0 0 24 24"><path :d="I.expand" /></svg>
    </div>
    <div class="tags"><span>Shounen</span><span>Action</span><span>Horror</span><span>Comedy</span></div>

    <div class="srcs">
      <b>Sources: All</b>
      <svg viewBox="0 0 24 24"><path :d="I.search" /></svg>
      <svg viewBox="0 0 24 24"><path :d="I.sort" /></svg>
    </div>
    <div class="chs">
      <div v-for="c in chapters" :key="c.n" class="ch" :class="{ read: c.read }">
        <div class="tx">
          <b>Chapter {{ c.n }}</b>
          <span>{{ c.g }}  ·  {{ c.t }}</span>
        </div>
        <svg viewBox="0 0 24 24"><path :d="c.dl ? I.dlDone : I.downloadOutline" /></svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app { position: absolute; inset: 0; margin-top: calc(var(--pw) * -0.11); background: #000; color: #f3e9d2; overflow: hidden; --d: var(--dp); line-height: 1.25; }
.head { position: relative; padding-bottom: calc(4 * var(--d)); }
.bd { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: blur(calc(4 * var(--d))); opacity: 0.2; }
.head::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.55) 60%, #000); }
.top { position: relative; z-index: 1; display: flex; align-items: center; height: calc(56 * var(--d)); margin-top: calc(var(--pw) * 0.11); padding: 0 calc(12 * var(--d)); }
.top svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; }
.sp { flex: 1; }
.info { position: relative; z-index: 1; display: flex; gap: calc(16 * var(--d)); padding: calc(8 * var(--d)) calc(16 * var(--d)) 0; }
.cover { width: calc(100 * var(--d)); height: calc(150 * var(--d)); object-fit: cover; border-radius: calc(2 * var(--d)); flex: none; }
.meta { min-width: 0; display: flex; flex-direction: column; gap: calc(2 * var(--d)); height: calc(150 * var(--d)); }
.meta b { font-size: calc(22 * var(--d)); line-height: calc(28 * var(--d)); font-weight: 700; margin-bottom: calc(4 * var(--d)); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.l { display: flex; align-items: center; gap: calc(4 * var(--d)); font-size: calc(14 * var(--d)); font-weight: 500; color: #8a8a8a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.l.m { font-weight: 400; }
.l svg { width: calc(16 * var(--d)); height: calc(16 * var(--d)); fill: #8a8a8a; flex: none; }
.l:nth-child(3) { margin-top: calc(2 * var(--d)); }

.actions { display: grid; grid-template-columns: repeat(4, 1fr); padding: calc(12 * var(--d)) calc(12 * var(--d)) 0; }
.actions span { display: flex; flex-direction: column; align-items: center; padding: calc(8 * var(--d)) calc(4 * var(--d)); font-size: calc(12 * var(--d)); color: #f3e9d2; }
.actions svg { width: calc(26 * var(--d)); height: calc(32 * var(--d)); fill: #f3e9d2; margin-bottom: calc(2 * var(--d)); }
.actions svg.big { width: calc(34 * var(--d)); }

.desc { position: relative; margin: calc(8 * var(--d)) calc(16 * var(--d)) 0; }
.desc p { margin: 0; font-size: calc(14 * var(--d)); line-height: calc(20 * var(--d)); color: #8a8a8a; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.desc::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: calc(24 * var(--d)); background: linear-gradient(to bottom, rgba(0, 0, 0, 0), #000); }
.desc svg { position: absolute; z-index: 1; left: 50%; bottom: 0; transform: translateX(-50%); width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; }
.tags { display: flex; align-items: flex-start; gap: calc(6 * var(--d)); padding: calc(12 * var(--d)) calc(16 * var(--d)); overflow: hidden; }
/* app Tag: labelMedium (12 sp / 16 sp line) + 10×6 dp padding */
.tags span { flex: none; padding: calc(6 * var(--d)) calc(10 * var(--d)); font-size: calc(12 * var(--d)); line-height: calc(16 * var(--d)); font-weight: 500; white-space: nowrap; background: #1a1a1a; border-radius: calc(2 * var(--d)); }

.srcs { display: flex; align-items: center; gap: calc(12 * var(--d)); height: calc(48 * var(--d)); padding: 0 calc(16 * var(--d)); }
.srcs b { flex: 1; font-size: calc(16 * var(--d)); font-weight: 700; }
.srcs svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; }
.ch { display: flex; align-items: center; padding: calc(10 * var(--d)) calc(16 * var(--d)) calc(10 * var(--d)) calc(16 * var(--d)); }
.tx { flex: 1; min-width: 0; }
.tx b { display: block; font-size: calc(16 * var(--d)); line-height: calc(24 * var(--d)); font-weight: 500; }
.tx span { display: block; margin-top: calc(2 * var(--d)); font-size: calc(12 * var(--d)); line-height: calc(16 * var(--d)); white-space: pre; }
.ch svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; margin-right: calc(12 * var(--d)); flex: none; }
.ch.read { opacity: 0.4; }
</style>
