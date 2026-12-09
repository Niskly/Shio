<script setup lang="ts">
import { computed } from 'vue'
import covers from './covers.json'
import { I } from './icons'

/**
 * The app's Home tab, Pure black theme (accent = white), sized in Android dp (--dp from Phone.vue):
 * AppTopBar (mode title · search · avatar), Section rows of HomeCards, CleanBottomBar with the mode circle.
 */
const props = withDefaults(defineProps<{ mode?: 'manga' | 'anime' | 'novel' }>(), { mode: 'manga' })

const C = covers as Record<string, { title: string, cover: string }[]>
const list = computed(() => C[props.mode] ?? C.manga)
const title = computed(() => ({ manga: 'Manga', anime: 'Anime', novel: 'Novel' })[props.mode])
const unit = computed(() => (props.mode === 'anime' ? 'Ep.' : 'Ch.'))
const history = computed(() => {
  const pick = props.mode === 'anime' ? [2, 5, 6] : props.mode === 'novel' ? [1, 3, 5] : [0, 1, 2]
  const nums = props.mode === 'anime' ? [7, 12, 3] : props.mode === 'novel' ? [41, 118, 9] : [112, 54, 189]
  const when = ['2m', '3h', '1d']
  const prog = [72, 35, 90]
  return pick.map((i, n) => ({ ...list.value[i], left: `${unit.value} ${nums[n]}`, right: when[n], p: prog[n] }))
})
const trending = computed(() => {
  const pick = props.mode === 'anime' ? [0, 1, 3] : props.mode === 'novel' ? [0, 2, 4] : [3, 4, 5]
  const nums = props.mode === 'anime' ? [25, 26, 37] : props.mode === 'novel' ? [210, 98, 65] : [380, 1131, 139]
  const score = ['9.1', '8.8', '8.7']
  return pick.map((i, n) => ({ ...list.value[i], left: `${unit.value} ${nums[n]}`, right: score[n] }))
})
const top = computed(() => [6, 7, 8].map(i => list.value[i]))
const third = computed(() => ({ manga: 'Top Rated', anime: 'Popular', novel: 'Top Rated' })[props.mode])
const letter = computed(() => title.value[0])
</script>

<template>
  <div class="app">
    <!-- AppTopBar -->
    <header class="bar">
      <b class="title">{{ title }}</b>
      <svg class="ic" viewBox="0 0 24 24"><path :d="I.search" /></svg>
      <span class="avatar"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#f3e9d2" /><circle cx="14" cy="17" r="2.6" fill="#000" /><circle cx="26" cy="17" r="2.6" fill="#000" /><path d="M13 24.5q7 6.5 14 0" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round" /></svg></span>
    </header>

    <div class="scroll">
      <div class="sec"><b>History</b></div>
      <div class="row">
        <div v-for="c in history" :key="c.cover" class="card">
          <div class="cov"><img :src="c.cover" alt="" loading="lazy"><span class="t">{{ c.title }}</span></div>
          <div class="prog"><i :style="{ width: `${c.p}%` }" /></div>
          <div class="meta"><span>{{ c.left }}</span><span>{{ c.right }}</span></div>
        </div>
      </div>

      <div class="sec"><b>Trending</b><svg viewBox="0 0 24 24"><path :d="I.dots" /></svg></div>
      <div class="row">
        <div v-for="c in trending" :key="c.cover" class="card">
          <div class="cov"><img :src="c.cover" alt="" loading="lazy"><span class="t">{{ c.title }}</span></div>
          <div class="meta"><span>{{ c.left }}</span><span>{{ c.right }}</span></div>
        </div>
      </div>

      <div class="sec"><b>{{ third }}</b><svg viewBox="0 0 24 24"><path :d="I.dots" /></svg></div>
      <div class="row">
        <div v-for="c in top" :key="c.cover" class="card">
          <div class="cov"><img :src="c.cover" alt="" loading="lazy"><span class="t">{{ c.title }}</span></div>
        </div>
      </div>
    </div>

    <!-- CleanBottomBar (default style): 2 tabs · mode circle · 2 tabs -->
    <nav class="nav">
      <span class="tab on"><svg viewBox="0 0 24 24"><path :d="I.home" /></svg><b>Home</b></span>
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.exploreO" /></svg><i>Browse</i></span>
      <span class="mode"><span class="circle">{{ letter }}</span></span>
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.libraryO" /></svg><i>Library</i></span>
      <span class="tab"><svg viewBox="0 0 24 24"><path :d="I.history" /></svg><i>History</i></span>
    </nav>
  </div>
</template>

<style scoped>
.app { position: absolute; inset: 0; display: flex; flex-direction: column; background: #000; color: #f3e9d2; --d: var(--dp); line-height: 1.25; }

.bar { flex: none; display: flex; align-items: center; height: calc(56 * var(--d)); padding: 0 calc(12 * var(--d)) 0 calc(16 * var(--d)); }
.title { flex: 1; font-size: calc(22 * var(--d)); font-weight: 700; letter-spacing: -0.01em; }
.ic { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; margin: 0 calc(12 * var(--d)); }
.avatar { width: calc(34 * var(--d)); height: calc(34 * var(--d)); margin-left: calc(4 * var(--d)); }
.avatar svg { width: 100%; height: 100%; display: block; }

.scroll { flex: 1; min-height: 0; overflow: hidden; }
.sec { display: flex; align-items: center; height: calc(32 * var(--d)); padding: 0 calc(8 * var(--d)) 0 calc(16 * var(--d)); margin: calc(18 * var(--d)) 0 calc(8 * var(--d)); }
.sec b { flex: 1; font-size: calc(22 * var(--d)); font-weight: 700; letter-spacing: -0.01em; }
.sec svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; margin-right: calc(4 * var(--d)); }
.sec:first-child { margin-top: calc(6 * var(--d)); }

.row { display: grid; grid-template-columns: repeat(3, 1fr); padding: 0 calc(12 * var(--d)); }
.card { min-width: 0; padding: calc(4 * var(--d)); }
.cov { position: relative; aspect-ratio: 2 / 3; overflow: hidden; border-radius: calc(2 * var(--d)); background: #1a1a1a; }
.cov img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cov::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 45%; background: linear-gradient(to bottom, transparent, #000); }
.t {
  position: absolute; z-index: 1; left: 0; right: 0; bottom: 0; padding: calc(8 * var(--d));
  font-size: calc(12 * var(--d)); line-height: calc(18 * var(--d)); font-weight: 700; text-shadow: 0 0 calc(2 * var(--d)) #000;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.prog { height: calc(3 * var(--d)); margin-top: calc(4 * var(--d)); border-radius: 99px; background: #262626; overflow: hidden; }
.prog i { display: block; height: 100%; border-radius: 99px; background: #f3e9d2; }
.meta { display: flex; justify-content: space-between; gap: calc(6 * var(--d)); margin-top: calc(4 * var(--d)); padding: 0 calc(2 * var(--d)); font-size: calc(11.5 * var(--d)); font-weight: 500; white-space: nowrap; }
.meta span:first-child { overflow: hidden; text-overflow: ellipsis; }

.nav { flex: none; position: relative; display: grid; grid-template-columns: 1fr 1fr calc(64 * var(--d)) 1fr 1fr; align-items: center; height: calc(60 * var(--d)); margin-top: calc(12 * var(--d)); padding-bottom: calc(20 * var(--d)); box-sizing: content-box; background: #000; }
.tab { display: flex; flex-direction: column; align-items: center; gap: calc(2 * var(--d)); }
.tab svg { width: calc(24 * var(--d)); height: calc(24 * var(--d)); fill: #f3e9d2; }
.tab b, .tab i { font-style: normal; font-size: calc(11 * var(--d)); line-height: 1.2; }
.tab b { font-weight: 700; }
.tab i { font-weight: 500; }
.mode { position: relative; height: 100%; }
.circle {
  position: absolute; left: 50%; top: calc(-12 * var(--d)); transform: translateX(-50%);
  display: grid; place-items: center; width: calc(44 * var(--d)); height: calc(44 * var(--d));
  border-radius: 50%; background: #f3e9d2; border: calc(2 * var(--d)) solid #000; box-sizing: border-box;
  font-size: calc(20 * var(--d)); font-weight: 700; color: #000;
}
</style>
