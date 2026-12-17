<script setup lang="ts">
import { computed, ref } from 'vue'
import { APK_URL, prettyDate, useRelease } from './useRelease'

const rel = useRelease()
/** 12/04/26 like the webapp */
function shortDate(d: string) {
  const t = new Date(`${d}T12:00:00Z`)
  return Number.isNaN(t.getTime()) ? d : t.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' })
}
const showAll = ref(false)
const newOpen = ref(false)
const NEW_LINES = 6
const newShown = computed(() => (newOpen.value ? rel.notes : rel.notes.slice(0, NEW_LINES)))
const open = ref<Record<string, boolean>>({})
const LINES = 2
function notesOf(r: { version: string, notes: string[] }) { return open.value[r.version] ? r.notes : r.notes.slice(0, LINES) }
const shown = computed(() => (showAll.value ? rel.releases : rel.releases.slice(0, 5)))
const links = [
  { t: 'Downloads and the Shio folder', d: 'Where chapters and episodes are saved, Wi-Fi only, limits.', href: '/docs/downloads' },
  { t: 'Extension repos', d: 'Manga, anime and novel repos that work in Shio.', href: '/docs/repos' },
]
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
        <h1 id="get-shio-for-android" class="t" tabindex="-1">Get <span class="mk">Shio</span> for Android <a class="header-anchor" href="#get-shio-for-android" aria-label="Permalink to &quot;Get Shio for Android&quot;">&#8203;</a></h1>
        <p class="lead">One APK, about {{ rel.sizeMb ?? 35 }} MB. After this, Shio updates itself: it checks on launch and shows what's new.</p>

        <!-- = shios.me /downloads card: icon · name + requirement · chips row over the button -->
        <div class="card">
          <img class="icon" src="/img/app-square.png" alt="" width="72" height="72">
          <div class="info">
            <b>Shio for Android</b>
            <span>Requires Android {{ rel.minAndroid }} or higher.</span>
          </div>
          <div class="side">
            <div class="chips">
              <span>v{{ rel.version }}</span>
              <span v-if="rel.date">{{ shortDate(rel.date) }}</span>
              <span v-if="rel.sizeMb">{{ rel.sizeMb }} MB</span>
            </div>
            <a class="btn" :href="APK_URL" download>Download</a>
          </div>
        </div>

        <section v-if="rel.notes.length" class="notes">
          <h2 id="whats-new" tabindex="-1">What's new in {{ rel.version }} <a class="header-anchor" href="#whats-new" :aria-label="`Permalink to &quot;What's new in ${rel.version}&quot;`">&#8203;</a></h2>
          <ul>
            <li v-for="(n, i) in newShown" :key="n"><span class="num">{{ i + 1 }}</span>{{ n }}</li>
          </ul>
          <button v-if="rel.notes.length > NEW_LINES" class="more-notes" @click="newOpen = !newOpen">
            {{ newOpen ? 'Show less' : `Show ${rel.notes.length - NEW_LINES} more` }}
          </button>
        </section>

        <section v-if="rel.releases?.length" class="releases">
          <h2 id="all-releases" tabindex="-1">All releases <a class="header-anchor" href="#all-releases" aria-label="Permalink to &quot;All releases&quot;">&#8203;</a></h2>
          <p class="sub">{{ rel.releases.length }} releases. The app updates itself, so you only need the newest.</p>
          <table>
            <thead><tr><th>Version</th><th>Date</th><th>Changes</th></tr></thead>
            <tbody>
              <tr v-for="r in shown" :key="r.version">
                <td class="v">{{ r.version }}</td>
                <td class="d">{{ prettyDate(r.date) }}</td>
                <td>
                  <ul><li v-for="n in notesOf(r)" :key="n">{{ n }}</li></ul>
                  <button v-if="r.notes.length > 2" class="more-notes" @click="open[r.version] = !open[r.version]">
                    {{ open[r.version] ? 'Show less' : `Show ${r.notes.length - 2} more` }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <button v-if="rel.releases.length > 5" class="more" @click="showAll = !showAll">
            {{ showAll ? 'Show fewer' : `Show all ${rel.releases.length} releases` }}
          </button>
        </section>
        <section class="links">
          <h2 id="more" tabindex="-1">More <a class="header-anchor" href="#more" aria-label="Permalink to &quot;More&quot;">&#8203;</a></h2>
          <div class="link-grid">
            <a v-for="l in links" :key="l.href" class="link" :href="l.href"><b>{{ l.t }}</b><span>{{ l.d }}</span></a>
          </div>
        </section>
        <section class="steps">
          <h2 id="install" tabindex="-1">Install in three steps <a class="header-anchor" href="#install" aria-label="Permalink to &quot;Install in three steps&quot;">&#8203;</a></h2>
          <ol>
            <li v-for="(s, i) in steps" :key="s.t">
              <span class="n">{{ i + 1 }}</span>
              <div><b>{{ s.t }}</b><p>{{ s.d }}</p></div>
            </li>
          </ol>
          <p class="help">Stuck? See <a href="/docs/install">Install and update</a> or <a href="/docs/troubleshooting">Troubleshooting</a>.</p>
          <p class="help">On a computer? <a href="/docs/extension">Get the Shio browser extension</a>.</p>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dl { color: var(--s-text); }
.t { margin: 0 0 12px !important; font-size: 40px !important; font-weight: 900; letter-spacing: -0.035em; line-height: 1.05; }
.mk { font-family: var(--s-marker); font-weight: 400; letter-spacing: 0; }
.lead { color: var(--s-soft); font-size: 16.5px; line-height: 1.6; margin: 0; }
.card { display: flex; align-items: center; gap: 18px; margin-top: 24px; padding: 18px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.icon { width: 72px; height: 72px; flex: none; margin: 0 !important; border-radius: var(--s-radius); }
.dark .icon { filter: none; }
.dark img.icon[src="/img/app-square.png"] { content: url("/img/app-icon-dark.png"); }
.dark img.icon[src="/img/extension.png"] { content: url("/img/extension-dark.png"); }
.info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.info b { font-size: 19px; font-weight: 800; letter-spacing: -0.01em; }
.info span { font-size: 13px; font-weight: 500; color: var(--s-text); }
.side { width: 260px; flex: none; display: flex; flex-direction: column; gap: 8px; }
.chips { display: flex; gap: 6px; }
.chips span { flex: 1 1 0; min-width: 0; display: inline-flex; align-items: center; justify-content: center; padding: 6px 8px; font-size: 12.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: var(--s-panel2); border: 1px solid var(--s-panel2); border-radius: var(--s-radius); }
.btn { display: flex; align-items: center; justify-content: center; width: 100%; padding: 12px 22px; border-radius: var(--s-radius); background: var(--s-accent); color: var(--s-on-accent) !important; border: 1px solid var(--s-accent); font-size: 15px; font-weight: 800; text-decoration: none !important; white-space: nowrap; }
.btn:hover { background: var(--s-accent-dark); border-color: var(--s-accent-dark); }
h2 { margin: 0 0 14px !important; padding: 0 !important; border: 0 !important; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; }
h2 .header-anchor { top: 0 !important; }
.notes, .steps, .releases, .links { margin-top: 40px; }
.releases table { margin: 16px 0 0 !important; }
.releases th, .releases td { padding: 12px 16px !important; vertical-align: top; text-align: left; }
.releases td.v { font-weight: 800; color: var(--s-text); white-space: nowrap; }
.releases td.d { color: var(--s-muted); white-space: nowrap; font-size: 14px; }
.releases td ul { margin: 0 !important; padding-left: 18px !important; }
.more-notes { display: block; margin: 4px 0 0 auto; padding: 0; background: none; border: 0; color: var(--s-accent); font-size: 13px; font-weight: 700; cursor: pointer; }
.releases td li { margin: 0 0 4px !important; font-size: 14px; line-height: 1.5; color: var(--s-soft); }
.notes .more-notes { margin-top: 12px; display: block; margin-left: auto; }
.more { margin-top: 8px; width: 100%; padding: 12px; font-weight: 800; color: var(--s-text); background: var(--s-panel2); border: 1px solid var(--s-panel2); border-radius: var(--s-radius); cursor: pointer; }
.more:hover { background: var(--s-hover); border-color: var(--s-hover); }
.link-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.link { display: flex; flex-direction: column; gap: 4px; padding: 18px 20px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); text-decoration: none !important; }
.link:hover { background: var(--s-panel2); border-color: var(--s-panel2); }
.link b { font-size: 16px; font-weight: 800; color: var(--s-text); }
.link span { color: var(--s-soft2); font-size: 14px; font-weight: 500; }
.sub { margin: -6px 0 0 !important; color: var(--s-muted); font-size: 14.5px; }
.sub b { color: var(--s-text); }
.notes ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.notes li { display: flex; align-items: baseline; gap: 12px; margin: 0; color: var(--s-soft); font-size: 15px; line-height: 1.5; }
.num { flex: none; min-width: 18px; font-family: var(--s-marker); font-size: 19px; line-height: 1; color: var(--s-text); }
.steps ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.steps li { display: flex; gap: 16px; margin: 0; padding: 18px 20px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.n { flex: none; display: grid; place-items: center; width: 32px; height: 32px; background: var(--s-accent); color: var(--s-on-accent); font-weight: 900; border-radius: var(--s-radius); }
.steps b { font-size: 16px; font-weight: 800; }
.steps p { margin: 4px 0 0; color: var(--s-soft2); font-size: 15px; line-height: 1.55; }
.help { margin-top: 16px; color: var(--s-muted); font-size: 14px; }
@media (max-width: 640px) { .link-grid { grid-template-columns: 1fr; } .releases th:nth-child(2), .releases td.d { display: none; } .card { flex-wrap: wrap; gap: 14px; padding: 16px; } .icon { width: 60px; height: 60px; } .side { width: 100%; } .t { font-size: 32px !important; } }
</style>
