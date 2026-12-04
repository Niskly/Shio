<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppHome from './AppHome.vue'
import AppReader from './AppReader.vue'
import AppSeries from './AppSeries.vue'
import covers from './covers.json'
import { I } from './icons'
import Phone from './Phone.vue'
import { APK_URL, prettyDate, useRelease } from './useRelease'

const rel = useRelease()

// hero: the headline word and the phone screen change together
const modes = [
  { k: 'manga', verb: 'Read', word: 'manga' },
  { k: 'anime', verb: 'Watch', word: 'anime' },
  { k: 'novel', verb: 'Read', word: 'novels' },
] as const
const idx = ref(0)
const mode = computed(() => modes[idx.value])
let timer: ReturnType<typeof setInterval> | undefined
function start() { stop(); timer = setInterval(() => { idx.value = (idx.value + 1) % modes.length }, 5000) }
function stop() { if (timer) clearInterval(timer) }
onMounted(() => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start() })
onBeforeUnmount(stop)

// the fake push follows the mode on the phone: manga Chainsaw Man, anime One Piece, novel Re:Zero
const CV = covers as Record<string, { title: string, cover: string }[]>
const notifs = {
  manga: { title: CV.manga[0].title, cover: CV.manga[0].cover, line: 'Chapter 190 is out' },
  anime: { title: 'One Piece', cover: CV.anime[7].cover, line: 'Episode 1155 is out' },
  novel: { title: 'Re:Zero', cover: CV.novel[3].cover, line: 'Chapter 142 is out' },
} as const
const notif = computed(() => notifs[mode.value.k])

// hero backdrop: every cover (manga, anime, novels) in 7 slow-drifting columns, faded into black
const allCovers = [...CV.manga, ...CV.anime, ...CV.novel].map(c => c.cover)
const wallCols = Array.from({ length: 7 }, (_, i) => {
  const col = Array.from({ length: 6 }, (_, j) => allCovers[(i * 6 + j * 5 + i) % allCovers.length])
  return [...col, ...col] // twice, so the drift loops without a jump
})

const stats = [
  { n: '3', t: 'modes in one app' },
  { n: '2,000+', t: 'extensions you can add' },
  { n: '3', t: 'trackers synced both ways' },
  { n: '0', t: 'ads, ever' },
]

const features = [
  { i: I.extension, t: 'Bring your own sources', d: 'Shio runs Mihon, Aniyomi and Tsundoku extensions. Add a repo once and every series pulls chapters from all of them.', big: true, chips: ['Keiyoushi', 'Yūzōnō', 'NovelSourcery', '+ any repo link'] },
  { i: I.sync, t: 'Synced both ways', d: 'A Shio account keeps your library and history on every phone. Connect Comick, AniList or MangaBaka and your statuses update there too.' },
  { i: I.offline, t: 'Works offline', d: 'Download chapters, episodes and novel chapters into your own Shio folder. Read with no signal, delete when you are done.' },
  { i: I.book, t: 'A reader that stays out of the way', d: 'Long strip, left to right or right to left. Pinch or double tap to zoom, crop borders, auto scroll, volume keys.' },
  { i: I.movie, t: 'A real anime player', d: 'Sub and dub servers, skip intro and outro, auto next, picture-in-picture and episode downloads.' },
  { i: I.bell, t: 'Know when it drops', d: 'New chapters and episodes from your library arrive as a push, with the cover.' },
  { i: I.widgets, t: 'Outside the app too', d: 'Continue, Library, Profile, Streak and Search widgets. Select any text on your phone and tap Shio to search it.' },
  { i: I.lock, t: 'Profiles and app lock', d: 'Up to six profiles on one phone, each with its own library. Lock Shio or a single profile with your fingerprint.' },
  { i: I.palette, t: 'Make it yours', d: 'Pure black, a dozen themes or your own, ten fonts. The app icon follows your theme.', wide: true },
]

const shots = [
  { k: 'home', t: 'Home', d: 'History, trending and top rated at a glance.' },
  { k: 'series', t: 'Every source, one page', d: 'Chapters from all your sources, merged and sorted.' },
  { k: 'reader', t: 'Reader', d: 'Paged or long strip, zoom, progress that syncs.' },
]

const faq = [
  { q: 'Is Shio free?', a: 'Yes. No ads, no paywall, no premium tier.' },
  { q: 'Why is it not on Google Play?', a: 'Extensions are APKs loaded at runtime, which Play does not allow. You get it here, and the app updates itself.' },
  { q: 'Is there an iPhone version?', a: 'No. Shio is Android only (8.0 and newer).' },
  { q: 'Do I need an account?', a: 'No. Everything works as a guest. An account only adds sync between phones and the website.' },
]
</script>

<template>
  <div class="home s-page">
    <!-- ───── hero ───── -->
    <section class="hero">
      <div class="wall" aria-hidden="true">
        <div class="wall-in">
          <div v-for="(col, i) in wallCols" :key="i" class="wcol" :class="{ up: i % 2 === 0 }">
            <img v-for="(c, j) in col" :key="j" :src="c" alt="" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
      <div class="wrap hero-grid">
        <div class="copy">
          <h1>
            <span class="rot">
              <Transition name="word" mode="out-in">
                <span :key="mode.k" class="w"><span class="verb">{{ mode.verb }}</span> <em>{{ mode.word }}</em>.</span>
              </Transition>
            </span>
          </h1>
          <p class="lead">
            Manga, anime and light novels in one clean black and white app.
            Plug in the extension repos you already use, sync with Comick, AniList and MangaBaka, and take it all offline.
          </p>
          <div class="ctas">
            <a class="btn primary" :href="APK_URL" download>Download APK</a>
            <a class="btn ghost" href="/docs/">How it works</a>
          </div>
          <p class="fine">
            Android {{ rel.minAndroid }}+<template v-if="rel.sizeMb"> · {{ rel.sizeMb }} MB</template><template v-if="rel.date"> · Updated {{ prettyDate(rel.date) }}</template>
          </p>
        </div>

        <div class="stage">
          <div class="notif" aria-hidden="true">
            <img class="ic" src="/img/app-square.png" alt="">
            <Transition name="nfade" mode="out-in">
              <div :key="mode.k" class="nbody">
                <div class="nt">
                  <span class="app">Shio</span>
                  <b>{{ notif.title }}</b>
                  <span>{{ notif.line }}</span>
                </div>
                <img class="nc" :src="notif.cover" alt="">
              </div>
            </Transition>
          </div>
          <Phone :width="272" class="hero-phone">
            <Transition name="screen">
              <AppHome :key="mode.k" :mode="mode.k" />
            </Transition>
          </Phone>
        </div>
      </div>
    </section>

    <!-- ───── stats ───── -->
    <section class="stats">
      <div class="wrap stats-grid">
        <div v-for="s in stats" :key="s.t" class="stat">
          <b>{{ s.n }}</b><span>{{ s.t }}</span>
        </div>
      </div>
    </section>

    <!-- ───── features ───── -->
    <section class="block">
      <div class="wrap">
        <div class="head">
          <span class="kicker">What's inside</span>
          <h2>Everything a reader needs. Nothing it doesn't.</h2>
        </div>
        <div class="bento">
          <article v-for="f in features" :key="f.t" class="feat" :class="{ big: f.big, wide: (f as any).wide }">
            <span class="fi"><svg viewBox="0 0 24 24"><path :d="f.i" /></svg></span>
            <h3>{{ f.t }}</h3>
            <p>{{ f.d }}</p>
            <div v-if="f.chips" class="chips">
              <span v-for="c in f.chips" :key="c">{{ c }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ───── screens ───── -->
    <section class="block shots-block">
      <div class="wrap">
        <div class="head">
          <span class="kicker">Inside the app</span>
          <h2>Pure black. Sharp corners. Zero clutter.</h2>
        </div>
      </div>
      <div class="shots">
        <figure v-for="s in shots" :key="s.k" class="shot">
          <Phone :width="236">
            <AppHome v-if="s.k === 'home'" mode="manga" />
            <AppSeries v-else-if="s.k === 'series'" />
            <AppReader v-else />
          </Phone>
          <figcaption><b>{{ s.t }}</b><span>{{ s.d }}</span></figcaption>
        </figure>
      </div>
    </section>

    <!-- ───── extensions ───── -->
    <section class="block">
      <div class="wrap">
        <div class="repo-cta">
          <div>
            <span class="kicker">Extensions</span>
            <h2>Got a repo link? One tap.</h2>
            <p>Pick a manga, anime or novel repo, tap <b>Add</b>, and Shio opens it ready to install. The default repos are already in the app.</p>
          </div>
          <a class="btn ghost" href="/docs/repos">Browse repos</a>
        </div>
      </div>
    </section>

    <!-- ───── faq ───── -->
    <section class="block">
      <div class="wrap faq-wrap">
        <div class="head">
          <span class="kicker">Questions</span>
          <h2>Quick answers</h2>
          <a class="more" href="/docs/faq">All questions</a>
        </div>
        <div class="faq">
          <details v-for="f in faq" :key="f.q">
            <summary>{{ f.q }}<svg viewBox="0 0 24 24"><path :d="I.plus" /></svg></summary>
            <p>{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- ───── final cta ───── -->
    <section class="final">
      <div class="wrap">
        <div class="final-card">
          <img src="/img/app-square.png" alt="" class="app-icon" width="104" height="104">
          <div class="fc-text">
            <h2>Get <span class="mk">Shio</span></h2>
            <p>Manga, anime and novels in one app. Free, no ads, updates itself.</p>
            <div class="fc-chips">
              <span>v{{ rel.version }}</span>
              <span>Android {{ rel.minAndroid }}+</span>
              <span v-if="rel.sizeMb">{{ rel.sizeMb }} MB</span>
            </div>
          </div>
          <div class="fc-btns">
            <a class="btn primary" :href="APK_URL" download>Download APK</a>
            <a class="btn ghost" href="/docs/download">What's new</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { --w: 1160px; color: var(--s-text); overflow-x: clip; }
.wrap { max-width: var(--w); margin: 0 auto; padding: 0 24px; }

/* buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  height: 52px; padding: 0 24px; border-radius: var(--s-radius);
  font-weight: 800; font-size: 15px; letter-spacing: 0.01em; text-decoration: none;
  transition: background 0.15s, color 0.15s, border-color 0.15s, transform 0.1s;
}
.btn svg { width: 20px; height: 20px; fill: currentColor; }
.btn:active { transform: translateY(1px); }
.btn.primary { background: #fff; color: #000; border: 2px solid #fff; }
.btn.primary:hover { background: #e6e6e6; border-color: #e6e6e6; }
.btn.ghost { background: var(--s-panel2); color: #fff; border: 2px solid var(--s-panel2); }
.btn.ghost:hover { background: #262626; border-color: #262626; }

/* ── hero ── */
.hero { position: relative; padding: 72px 0 56px; background: #000; overflow: hidden; isolation: isolate; }
/* faded cover wall behind the hero: tilted, dark, slowly drifting, melting into black at every edge */
.wall { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; }
.wall-in {
  position: absolute; left: 50%; top: 50%; width: 140%; height: 220%;
  display: grid; grid-template-columns: repeat(7, 1fr); gap: 14px;
  transform: translate(-50%, -50%) rotate(-10deg);
}
.wcol { display: flex; flex-direction: column; gap: 14px; animation: drift 90s linear infinite; will-change: transform; }
.wcol.up { animation-direction: reverse; }
.wcol img { width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 4px; display: block; filter: grayscale(0.35) brightness(0.55) contrast(1.05); opacity: 0.55; }
@keyframes drift { from { transform: translateY(0); } to { transform: translateY(-50%); } }
.wall::after {
  content: ''; position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 30% 45%, rgba(0, 0, 0, 0.92), rgba(0, 0, 0, 0.55) 60%, transparent 100%),
    linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.55) 22%, rgba(0, 0, 0, 0.55) 70%, #000 100%),
    linear-gradient(to right, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0.7));
}
.hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; align-items: center; gap: 48px; }
.eyebrow {
  display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px;
  border: 1px solid var(--s-panel); background: var(--s-panel); border-radius: var(--s-radius);
  font-size: 13px; font-weight: 700; color: var(--s-text);
}
.dot { width: 7px; height: 7px; border-radius: 50%; background: #fff; animation: pulse 2s infinite; }
@keyframes pulse { 50% { opacity: 0.25; } }
h1 {
  margin: 22px 0 18px; font-size: clamp(44px, 6.6vw, 84px); line-height: 0.98; font-weight: 900; letter-spacing: -0.045em;
}
.rot { display: inline-block; min-height: 1.05em; }
.w { display: inline-block; white-space: nowrap; }
.w em { font-style: normal; font-family: var(--s-marker); font-weight: 400; letter-spacing: 0; }
.word-enter-active, .word-leave-active { transition: opacity 0.28s ease, transform 0.28s ease, filter 0.28s ease; }
.word-enter-from { opacity: 0; transform: translateY(0.35em); filter: blur(6px); }
.word-leave-to { opacity: 0; transform: translateY(-0.35em); filter: blur(6px); }
.lead { max-width: 540px; font-size: 18px; line-height: 1.6; color: #cfcfcf; }
.ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.ctas.center { justify-content: center; }
.fine { margin-top: 16px; font-size: 13px; font-weight: 600; color: var(--s-muted); }

.stage { position: relative; display: flex; flex-direction: column; align-items: center; gap: 18px; }
.hero-phone { position: relative; z-index: 1; }
.hero-phone :deep(.content) { overflow: hidden; }
.screen-enter-active, .screen-leave-active { transition: opacity 0.45s ease, transform 0.45s ease; }
.screen-enter-from { opacity: 0; transform: scale(0.97); }
.screen-leave-to { opacity: 0; transform: scale(1.02); }
.notif {
  position: absolute; z-index: 2; top: 58%; left: 50%; transform: translateX(-108%);
  display: flex; align-items: center; gap: 10px; width: 268px; padding: 11px 12px;
  background: #161616; border: 1px solid #161616; border-radius: 18px;
  animation: float 6s ease-in-out infinite;
}
@keyframes float { 50% { transform: translateX(-108%) translateY(-8px); } }
.notif .ic { flex: none; width: 38px; height: 38px; border-radius: 8px; display: block; }
.nbody { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; }
.nfade-enter-active, .nfade-leave-active { transition: opacity 0.25s ease; }
.nfade-enter-from, .nfade-leave-to { opacity: 0; }
.nt { display: flex; flex-direction: column; min-width: 0; flex: 1; font-size: 12px; line-height: 1.3; }
.nt .app { color: var(--s-muted); font-weight: 600; font-size: 11px; }
.nt b { font-size: 13.5px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nt span:last-child { color: #d6d6d6; font-weight: 500; }
.nc { width: 38px; height: 38px; object-fit: cover; border-radius: 8px; flex: none; }

/* ── stats ── */
.stats { padding: 8px 0 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.stat { display: flex; flex-direction: column; gap: 4px; padding: 24px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.stat b { font-size: 40px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; }
.stat span { font-size: 14px; color: var(--s-muted); font-weight: 600; }

/* ── sections ── */
.block { padding: 96px 0 0; }
.head { position: relative; margin-bottom: 36px; }
.kicker { display: inline-block; margin-bottom: 12px; font-size: 12px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--s-muted); }
h2 { margin: 0; font-size: clamp(30px, 4vw, 48px); font-weight: 900; letter-spacing: -0.035em; line-height: 1.05; max-width: 900px; text-wrap: balance; }
.more { position: absolute; right: 0; bottom: 6px; display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: 14px; color: #fff; text-decoration: none; }
.more svg { width: 18px; height: 18px; fill: currentColor; }

.bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.feat { position: relative; padding: 28px 26px 30px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); transition: background 0.2s, border-color 0.2s; }
.feat:hover { background: #141414; border-color: #141414; }
.feat.big { grid-column: span 2; background: var(--s-panel2); border-color: var(--s-panel2); }
.feat.wide { grid-column: span 3; }
.feat.big:hover { background: #1f1f1f; border-color: #1f1f1f; }
.fi { display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: 18px; background: #fff; border-radius: var(--s-radius); }
.fi svg { width: 24px; height: 24px; fill: #000; }
.feat h3 { margin: 0 0 8px; font-size: 19px; font-weight: 800; letter-spacing: -0.015em; }
.feat p { margin: 0; color: #bdbdbd; font-size: 15px; line-height: 1.6; max-width: 520px; }
.feat.big h3 { font-size: 26px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.chips span { padding: 6px 12px; font-size: 13px; font-weight: 700; background: #000; border: 1px solid #000; border-radius: var(--s-radius); }

.shots { display: flex; justify-content: center; gap: 56px; padding: 8px 24px 4px; }
.shot { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 18px; }
.shot:nth-child(2) { transform: translateY(36px); }
.shot figcaption { display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; max-width: 236px; }
.shot figcaption b { font-size: 16px; font-weight: 800; }
.shot figcaption span { font-size: 14px; color: var(--s-muted); }

.repo-cta {
  display: flex; align-items: center; justify-content: space-between; gap: 32px; padding: 40px;
  background: var(--s-panel); border: 1px solid var(--s-panel);
}
.repo-cta p { margin: 14px 0 0; color: #bdbdbd; font-size: 16px; max-width: 560px; line-height: 1.6; }
.repo-cta p b { color: #fff; }
.repo-cta .btn { flex: none; }

.faq { display: grid; gap: 8px; }
.faq details { padding: 0 22px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 0; cursor: pointer; list-style: none; font-size: 18px; font-weight: 800; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { width: 22px; height: 22px; fill: #fff; flex: none; transition: transform 0.2s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq p { margin: -6px 0 22px; color: #bdbdbd; font-size: 16px; line-height: 1.6; max-width: 720px; }

.final { margin-top: 110px; padding: 0 0 100px; }
.final-card {
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 28px;
  padding: 32px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius);
  background-image: radial-gradient(circle at 0% 0%, rgba(255, 255, 255, 0.06), transparent 45%);
}
.app-icon { width: 104px; height: 104px; border-radius: 22px; display: block; }
.final h2 { margin: 0; font-size: clamp(36px, 4.6vw, 56px); }
.mk { font-family: var(--s-marker); font-weight: 400; letter-spacing: 0; }
.fc-text p { margin: 8px 0 0; color: #cfcfcf; font-size: 16px; line-height: 1.5; }
.fc-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
.fc-chips span { padding: 6px 10px; font-size: 13px; font-weight: 700; background: var(--s-panel2); border: 1px solid var(--s-panel2); border-radius: var(--s-radius); }
.fc-btns { display: flex; flex-direction: column; gap: 8px; width: 220px; }
.fc-btns .btn { width: 100%; }

/* ── responsive ── */
@media (max-width: 960px) {
  .final-card { grid-template-columns: 1fr; justify-items: center; text-align: center; padding: 28px 20px; gap: 20px; }
  .fc-chips { justify-content: center; }
  .fc-btns { width: 100%; max-width: 360px; }

  .hero { padding: 12px 0 40px; }
  .wall-in { width: 220%; grid-template-columns: repeat(7, 1fr); gap: 10px; }
  .wcol { gap: 10px; }
  .wall::after { background: radial-gradient(ellipse 80% 45% at 50% 30%, rgba(0, 0, 0, 0.5), transparent 100%), linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.6) 18%, rgba(0, 0, 0, 0.75) 55%, #000 100%); }
  .hero-grid { grid-template-columns: 1fr; gap: 36px; }
  .stage { order: -1; }
  .copy { text-align: center; display: flex; flex-direction: column; align-items: center; }
  .lead { font-size: 16.5px; }
  .ctas { justify-content: center; }
  .notif { top: 58%; transform: translateX(-92%) scale(0.88); }
  @keyframes float { 50% { transform: translateX(-92%) scale(0.88) translateY(-6px); } }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .stat { padding: 20px; }
  .stat b { font-size: 32px; }
  .bento { grid-template-columns: 1fr 1fr; }
  .feat.big { grid-column: span 2; }
  .feat.wide { grid-column: auto; }
  .shots { justify-content: flex-start; overflow-x: auto; scroll-snap-type: x mandatory; gap: 28px; padding-bottom: 20px; }
  .shot { scroll-snap-align: center; }
  .shot:nth-child(2) { transform: none; }
  .repo-cta { flex-direction: column; align-items: flex-start; padding: 28px; }
  .block { padding-top: 72px; }
  .more { position: static; margin-top: 14px; }
}
@media (max-width: 600px) {
  .wrap { padding: 0 18px; }
  .btn { height: 50px; padding: 0 16px; }
  /* Download APK · How it works side by side */
  .ctas { width: 100%; flex-direction: row; flex-wrap: nowrap; gap: 8px; }
  .ctas .btn { flex: 1 1 0; min-width: 0; }
  .hero-phone { --pw: 196px !important; }
  .fc-btns .btn { width: 100%; }
  .notif { width: 236px; transform: translateX(-74%) scale(0.85); top: 62%; }
  @keyframes float { 50% { transform: translateX(-74%) scale(0.85) translateY(-6px); } }
  .bento { grid-template-columns: 1fr; }
  .feat.big { grid-column: auto; }
  .feat { padding: 20px 18px; display: grid; grid-template-columns: 40px 1fr; column-gap: 16px; }
  .fi { width: 40px; height: 40px; margin: 2px 0 0; grid-row: span 3; }
  .feat h3, .feat.big h3 { font-size: 17px; margin-bottom: 4px; }
  .feat p { font-size: 14.5px; }
  .chips { margin-top: 14px; }
  .stat b { font-size: 28px; }
}
@media (prefers-reduced-motion: reduce) {
  .wcol { animation: none; }
  .notif, .dot { animation: none; }
}
</style>
