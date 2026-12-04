<script setup lang="ts">
import { ref } from 'vue'
import { I } from './icons'
import { APK_URL, prettyDate, REPO_URL, useRelease } from './useRelease'

const rel = useRelease()
const copied = ref(false)
async function copyLink() {
  try { await navigator.clipboard.writeText(APK_URL); copied.value = true; setTimeout(() => (copied.value = false), 1600) }
  catch {}
}
const steps = [
  { t: 'Download the APK', d: 'Tap the button. Your browser saves shio.apk to Downloads.' },
  { t: 'Allow the install', d: 'Open the file. If Android asks, allow "Install unknown apps" for your browser, then go back.' },
  { t: 'Open Shio', d: 'Pick a theme, a font and your Shio folder. That is the whole setup.' },
]
</script>

<template>
  <div class="dl">
    <div>
      <div>
        <h1 class="t">Get <span class="mk">Shio</span> for Android</h1>
        <p class="lead">One APK, about {{ rel.sizeMb ?? 35 }} MB. After this, Shio updates itself: it checks on launch and shows what's new.</p>

        <div class="card">
          <div class="top">
            <img src="/img/app-icon.png" alt="" width="64" height="64">
            <div>
              <b>Shio {{ rel.version }}</b>
              <span>Released {{ prettyDate(rel.date) || 'recently' }}</span>
            </div>
          </div>
          <div class="facts">
            <span><i>Android</i>{{ rel.minAndroid }}+</span>
            <span v-if="rel.sizeMb"><i>Size</i>{{ rel.sizeMb }} MB</span>
            <span><i>Build</i>{{ rel.versionCode }}</span>
          </div>
          <a class="btn primary" :href="APK_URL" download>Download APK</a>
          <div class="alt">
            <button @click="copyLink">
              {{ copied ? 'Link copied' : 'Copy link' }}
            </button>
            <a :href="REPO_URL" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>

        <section v-if="rel.notes.length" class="notes">
          <h2>What's new in {{ rel.version }}</h2>
          <ul>
            <li v-for="n in rel.notes" :key="n"><span class="sq" />{{ n }}</li>
          </ul>
        </section>

        <section class="steps">
          <h2>Install in three steps</h2>
          <ol>
            <li v-for="(s, i) in steps" :key="s.t">
              <span class="n">{{ i + 1 }}</span>
              <div><b>{{ s.t }}</b><p>{{ s.d }}</p></div>
            </li>
          </ol>
          <p class="help">Stuck? See <a href="/docs/install">Install and update</a> or <a href="/docs/troubleshooting">Troubleshooting</a>.</p>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dl { color: #fff; }
.t { margin: 0 0 12px !important; font-size: 40px !important; font-weight: 900; letter-spacing: -0.035em; line-height: 1.05; }
.mk { font-family: var(--s-marker); font-weight: 400; letter-spacing: 0; }
.lead { color: #cfcfcf; font-size: 16.5px; line-height: 1.6; margin: 0; }
.card { margin-top: 24px; padding: 22px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.top { display: flex; gap: 16px; align-items: center; }
.top img { border-radius: 16px; margin: 0; }
.top div { display: flex; flex-direction: column; gap: 2px; }
.top b { font-size: 22px; font-weight: 900; letter-spacing: -0.02em; }
.top span { color: var(--s-muted); font-weight: 600; font-size: 14px; }
.facts { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0; }
.facts span { display: inline-flex; gap: 8px; padding: 7px 12px; font-size: 14px; font-weight: 800; background: var(--s-panel2); border: 1px solid var(--s-panel2); border-radius: var(--s-radius); }
.facts i { font-style: normal; color: var(--s-muted); font-weight: 600; }
.btn { display: flex; align-items: center; justify-content: center; gap: 10px; height: 54px; width: 100%; border-radius: var(--s-radius); font-weight: 800; font-size: 16px; text-decoration: none !important; }
.btn svg { width: 22px; height: 22px; fill: currentColor; }
.btn.primary { background: #fff; color: #000 !important; border: 1px solid #fff; }
.btn.primary:hover { background: #e6e6e6; border-color: #e6e6e6; }
.alt { display: flex; gap: 8px; margin-top: 8px; }
.alt > * { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 44px; font-size: 14px; font-weight: 700; color: #fff !important; text-decoration: none !important; background: var(--s-panel2); border: 1px solid var(--s-panel2); border-radius: var(--s-radius); }
.alt > *:hover { background: #262626; border-color: #262626; }
.alt svg { width: 18px; height: 18px; fill: currentColor; }
h2 { margin: 0 0 14px !important; padding: 0 !important; border: 0 !important; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; }
.notes, .steps { margin-top: 40px; }
.notes ul { list-style: none; margin: 0; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; background: var(--s-panel); border-radius: var(--s-radius); }
.notes li { display: flex; align-items: baseline; gap: 12px; margin: 0; color: #dcdcdc; font-size: 15px; line-height: 1.5; }
.sq { flex: none; width: 8px; height: 8px; background: #fff; transform: translateY(-2px); }
.steps ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.steps li { display: flex; gap: 16px; margin: 0; padding: 18px 20px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.n { flex: none; display: grid; place-items: center; width: 32px; height: 32px; background: #fff; color: #000; font-weight: 900; border-radius: var(--s-radius); }
.steps b { font-size: 16px; font-weight: 800; }
.steps p { margin: 4px 0 0; color: #bdbdbd; font-size: 15px; line-height: 1.55; }
.help { margin-top: 16px; color: var(--s-muted); font-size: 14px; }
@media (max-width: 600px) { .card { padding: 18px; } .t { font-size: 32px !important; } }
</style>
