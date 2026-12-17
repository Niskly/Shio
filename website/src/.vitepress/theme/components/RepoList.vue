<script setup lang="ts">
import { computed, ref } from 'vue'
import { I } from './icons'

/** Extension repos (keep in step with shios.me /downloads). "Add" opens the app: me.shios.app://add-repo?url=… */
type Kind = 'manga' | 'anime' | 'novel'
const repos: { kind: Kind, name: string, note: string, ext: number, nsfw: number, def?: boolean, url: string }[] = [
  { kind: 'manga', name: 'Keiyoushi', note: 'The main Mihon repo', ext: 1556, nsfw: 436, def: true, url: 'https://raw.githubusercontent.com/keiyoushi/extensions/repo/index.min.json' },
  { kind: 'manga', name: 'MiguelMA3', note: 'Filtered copy of Keiyoushi', ext: 1242, nsfw: 674, url: 'https://raw.githubusercontent.com/MiguelMA3/mihon-extensions/repo/index.min.json' },
  { kind: 'manga', name: 'Cursed Yūzōnō', note: '18+ only', ext: 6, nsfw: 6, url: 'https://raw.githubusercontent.com/yuzono/cursed-manga-repo/repo/index.min.json' },
  { kind: 'manga', name: 'Kavita', note: 'Your own Kavita server', ext: 1, nsfw: 0, url: 'https://raw.githubusercontent.com/Kareadita/tach-extension/repo/index.min.json' },
  { kind: 'manga', name: 'Suwayomi', note: 'Your own Suwayomi server', ext: 1, nsfw: 0, url: 'https://raw.githubusercontent.com/suwayomi/tachiyomi-extension/repo/index.min.json' },
  { kind: 'anime', name: 'Yūzōnō', note: 'The main Aniyomi repo', ext: 250, nsfw: 74, def: true, url: 'https://raw.githubusercontent.com/yuzono/anime-repo/repo/index.min.json' },
  { kind: 'anime', name: 'SalmanBappi', note: 'More English anime, movies and BDIX', ext: 99, nsfw: 3, url: 'https://raw.githubusercontent.com/salmanbappi/extensions-repo/main/index.min.json' },
  { kind: 'anime', name: 'Secozzi', note: 'Jellyfin, Stremio, Torbox', ext: 3, nsfw: 0, url: 'https://raw.githubusercontent.com/Secozzi/aniyomi-extensions/refs/heads/repo/index.min.json' },
  { kind: 'anime', name: 'MSR', note: 'Small, non-English', ext: 1, nsfw: 0, url: 'https://raw.githubusercontent.com/msrofficial/anime-extensions/repo/index.min.json' },
  { kind: 'novel', name: 'NovelSourcery', note: 'Tsundoku novel extensions', ext: 171, nsfw: 0, def: true, url: 'https://raw.githubusercontent.com/NovelSourcery/extensions/repo/index.min.json' },
]
const tabs = [{ k: 'all', t: 'All' }, { k: 'manga', t: 'Manga' }, { k: 'anime', t: 'Anime' }, { k: 'novel', t: 'Novel' }] as const
const tab = ref<string>('all')
const shown = computed(() => repos.filter(r => tab.value === 'all' || r.kind === tab.value))
const copied = ref('')
async function copy(u: string) {
  try { await navigator.clipboard.writeText(u); copied.value = u; setTimeout(() => (copied.value = ''), 1500) }
  catch {}
}
const add = (u: string) => `me.shios.app://add-repo?url=${encodeURIComponent(u)}`
</script>

<template>
  <div class="repos">
    <div class="tabs" role="tablist">
      <button v-for="t in tabs" :key="t.k" role="tab" :aria-selected="tab === t.k" :class="{ on: tab === t.k }" @click="tab = t.k">{{ t.t }}</button>
    </div>
    <div class="list">
      <div v-for="r in shown" :key="r.url" class="row">
        <div class="name">
          <b>{{ r.name }}<span v-if="r.def" class="def">In Shio</span></b>
          <span>{{ r.note }}</span>
        </div>
        <span class="kind">{{ r.kind }}</span>
        <span class="count"><b>{{ r.ext.toLocaleString('en') }}</b> ext<template v-if="r.nsfw"> · {{ r.nsfw }} 18+</template></span>
        <div class="acts">
          <button class="copy" :aria-label="`Copy ${r.name} link`" @click="copy(r.url)">{{ copied === r.url ? 'Copied' : 'Copy' }}</button>
          <a class="add" :href="add(r.url)" :aria-label="`Add ${r.name} to Shio`">Add</a>
        </div>
      </div>
    </div>
    <p class="note">
      <b>Add</b> opens the Shio app on your phone and asks before adding. On a computer, copy the link and paste it in
      Shio → Profile → Sources → Outsourced → Manage → Repos.
    </p>
  </div>
</template>

<style scoped>
.repos { margin-top: 28px; }
.tabs { display: inline-flex; gap: 4px; padding: 4px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); margin-bottom: 14px; }
.tabs button { padding: 8px 16px; font-size: 13px; font-weight: 800; color: var(--s-muted); border-radius: var(--s-radius); }
.tabs button:hover { color: var(--s-text); }
.tabs button.on { background: var(--s-accent); color: var(--s-on-accent); }
.list { display: grid; gap: 6px; }
.row { display: grid; grid-template-columns: 1fr 60px 150px auto; gap: 14px; align-items: center; padding: 14px 16px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.row:hover { background: var(--s-hover); border-color: var(--s-hover); }
.name { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.name b { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 16px; font-weight: 800; color: var(--s-text); }
.name span { color: var(--s-muted); font-size: 14px; }
.def { font-size: 11px !important; font-weight: 800; color: var(--s-on-accent) !important; background: var(--s-accent); padding: 2px 6px; border-radius: var(--s-radius); text-transform: uppercase; letter-spacing: 0.06em; }
.kind { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: var(--s-text); }
.count { color: var(--s-muted); font-size: 14px; font-weight: 600; white-space: nowrap; }
.count b { color: var(--s-text); }
.acts { display: flex; gap: 8px; }
.acts button, .add { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 38px; min-width: 38px; border-radius: var(--s-radius); border: 1px solid var(--s-panel2); color: var(--s-text); background: var(--s-panel2); font-size: 14px; font-weight: 800; text-decoration: none !important; }
.copy { padding: 0 14px; min-width: 72px !important; }
.add { padding: 0 16px; background: var(--s-accent); color: var(--s-on-accent) !important; border-color: var(--s-accent); }
.acts button:hover { background: var(--s-hover); border-color: var(--s-hover); }
.add:hover { background: var(--s-accent-dark); }
.acts svg { width: 18px; height: 18px; fill: currentColor; }
.note { margin-top: 16px; color: var(--s-muted) !important; font-size: 14px; }
.note b { color: var(--s-text); }
@media (max-width: 720px) {
  .row { grid-template-columns: 1fr auto; grid-template-areas: 'name acts' 'meta meta'; row-gap: 8px; }
  .name { grid-area: name; }
  .acts { grid-area: acts; }
  .kind { grid-area: meta; }
  .count { grid-area: meta; justify-self: end; }
}
</style>
