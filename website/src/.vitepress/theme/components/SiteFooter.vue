<script setup lang="ts">
import { I } from './icons'
import { APK_URL, REPO_URL } from './useRelease'

const year = new Date().getFullYear()
const cols = [
  { t: 'App', l: [{ t: 'Download', h: '/docs/download' }, { t: 'Direct APK', h: APK_URL }, { t: 'Extension repos', h: '/docs/repos' }] },
  { t: 'Guides', l: [{ t: 'Getting started', h: '/docs/' }, { t: 'Extensions and repos', h: '/docs/extensions' }, { t: 'Account and sync', h: '/docs/sync' }, { t: 'FAQ', h: '/docs/faq' }] },
  { t: 'More', l: [{ t: 'Troubleshooting', h: '/docs/troubleshooting' }, { t: 'Privacy', h: '/privacy/' }, { t: 'GitHub', h: REPO_URL }] },
]
</script>

<template>
  <footer class="foot">
    <div class="in">
      <div class="brand">
        <a href="/" class="logo"><img src="/img/shio-white.png" alt="" width="26" height="26"><span>Shio</span></a>
        <p>Manga, anime and light novels on Android. Free, no ads.</p>
        <a class="gh" :href="REPO_URL" target="_blank" rel="noopener">GitHub</a>
      </div>
      <nav v-for="c in cols" :key="c.t" class="col">
        <b>{{ c.t }}</b>
        <a v-for="l in c.l" :key="l.t" :href="l.h">{{ l.t }}</a>
      </nav>
    </div>
    <div class="base">
      <span>© {{ year }} Shio</span>
      <span>Shio doesn't host any content. Sources and extensions are run by third parties.</span>
    </div>
  </footer>
</template>

<style scoped>
.foot { background: var(--s-panel); }
.in { max-width: 1160px; margin: 0 auto; padding: 56px 24px 40px; display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 32px; }
.logo { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: #fff; font-family: var(--s-marker); font-size: 26px; }
.brand p { margin: 14px 0 18px; color: var(--s-muted); font-size: 14px; max-width: 280px; line-height: 1.6; }
.gh { display: inline-grid; place-items: center; height: 38px; padding: 0 16px; color: #fff; font-size: 14px; font-weight: 700; text-decoration: none; background: var(--s-panel2); border: 1px solid var(--s-panel2); border-radius: var(--s-radius); }
.gh:hover { background: #262626; border-color: #262626; }
.gh svg { width: 20px; height: 20px; fill: #fff; }
.col { display: flex; flex-direction: column; gap: 10px; }
.col b { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 4px; }
.col a { color: var(--s-muted); font-size: 14px; font-weight: 600; text-decoration: none; }
.col a:hover { color: #fff; }
.base { max-width: 1160px; margin: 0 auto; padding: 20px 24px 32px; display: flex; justify-content: space-between; gap: 16px; color: var(--s-muted); font-size: 13px; font-weight: 500; }
@media (max-width: 800px) {
  .in { grid-template-columns: 1fr 1fr; }
  .brand { grid-column: span 2; }
  .base { flex-direction: column; }
}
</style>
