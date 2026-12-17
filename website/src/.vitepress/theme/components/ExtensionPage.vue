<script setup lang="ts">
const version = '0.3.8'
const sizeMb = '0.7'
const steps = [
  { t: 'Download the zip', d: 'The button saves shio-extension.zip to your Downloads.' },
  { t: 'Load it in Chrome', d: 'Open chrome://extensions, turn on Developer mode, drag the zip onto the page (or unzip it and pick Load unpacked).' },
  { t: 'Sign in', d: 'Click the Shio icon. Sign in with your Shio account, or continue as guest. Pin it so the icon stays on your toolbar.' },
]
const features = [
  { t: 'Tracks what you read', d: 'On a series or chapter page of a website you turned on, Shio saves it to your history with the chapter number. No copying links.' },
  { t: 'The same library as the app', d: 'Sign in with your Shio account and the library, history and new chapters in the popup are the ones on your phone.' },
  { t: 'Links to the right series', d: 'Each site series is matched to its Comick, AniList or MangaBaka entry. When a match is wrong, Link series lets you pick the right one and it is remembered.' },
  { t: 'Connect and sync', d: 'Comick, AniList and MangaBaka connect the same way as in the app. Sync now merges both lists; statuses and chapters go both ways.' },
  { t: 'Per-chapter notifications', d: 'New chapters arrive as desktop notifications with Read (or Watch) and Mute, and the icon badge counts what you have not opened.' },
  { t: 'Yours', d: 'The same themes and languages as the app, Alt+Shift+S opens the popup, and Export / Import moves your settings, links and websites as one file.' },
]
</script>

<template>
  <div class="dl">
    <div>
      <div>
        <h1 id="get-shio-for-your-browser" class="t" tabindex="-1">Get <span class="mk">Shio</span> for your browser <a class="header-anchor" href="#get-shio-for-your-browser" aria-label="Permalink to &quot;Get Shio for your browser&quot;">&#8203;</a></h1>
        <p class="lead">The Shio icon next to the address bar: it notices the series pages you open, saves them to your account and keeps your trackers in sync. Chrome, Edge, Brave and Opera.</p>

        <div class="card">
          <img class="icon" src="/img/extension.png" alt="" width="72" height="72">
          <div class="info">
            <b>Shio for your browser</b>
            <span>Requires Chrome 111 or newer. Works on Windows, macOS, Linux, ChromeOS.</span>
          </div>
          <div class="side">
            <div class="chips">
              <span>v{{ version }}</span>
              <span>{{ sizeMb }} MB</span>
              <span>Zip</span>
            </div>
            <a class="btn" href="/shio-extension.zip" download>Download</a>
          </div>
        </div>

        <section class="steps">
          <h2 id="install" tabindex="-1">Install in three steps <a class="header-anchor" href="#install" aria-label="Permalink to &quot;Install in three steps&quot;">&#8203;</a></h2>
          <ol>
            <li v-for="(s, i) in steps" :key="s.t">
              <span class="n">{{ i + 1 }}</span>
              <div><b>{{ s.t }}</b><p>{{ s.d }}</p></div>
            </li>
          </ol>
        </section>

        <section class="notes">
          <h2 id="what-it-does" tabindex="-1">What it does <a class="header-anchor" href="#what-it-does" aria-label="Permalink to &quot;What it does&quot;">&#8203;</a></h2>
          <table class="tbl">
            <thead>
              <tr><th>Feature</th><th>What you get</th></tr>
            </thead>
            <tbody>
              <tr v-for="f in features" :key="f.t"><td><b>{{ f.t }}</b></td><td>{{ f.d }}</td></tr>
            </tbody>
          </table>
        </section>

        <section class="notes">
          <h2 id="what-it-is-not" tabindex="-1">What it is not <a class="header-anchor" href="#what-it-is-not" aria-label="Permalink to &quot;What it is not&quot;">&#8203;</a></h2>
          <ul>
            <li><div><b>Not a reader</b><p>There is no reader or player in the popup. Shio opens the series where you read or watch it, and the app does the reading.</p></div></li>
            <li><div><b>Not a tracker of everywhere</b><p>It only runs on websites you turn on in Settings → Websites. All-website tracking is a switch you choose, never on by default.</p></div></li>
          </ul>
          <p class="help">Stuck? The same pages apply: <a href="/docs/">Getting started</a>, <a href="/docs/sync">Account and sync</a>.</p>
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
.notes, .steps { margin-top: 40px; }
.notes ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.notes li { display: flex; margin: 0; color: var(--s-soft); font-size: 15px; line-height: 1.5; }
.notes li b { display: block; color: var(--s-text); font-size: 15.5px; font-weight: 800; margin-bottom: 2px; }
.notes li p { margin: 0; color: var(--s-soft2); font-size: 15px; line-height: 1.55; }
.tbl { display: table; width: 100%; margin: 0; border-collapse: separate; border-spacing: 0 4px; }
.tbl th, .tbl td { border: 0; padding: 10px 16px; text-align: left; vertical-align: top; }
.tbl tr { background: var(--s-panel); }
.tbl th { background: var(--s-panel2); color: var(--s-text); font-size: 13px; font-weight: 800; }
.tbl td { color: var(--s-soft); font-size: 15px; line-height: 1.55; }
.tbl td b { color: var(--s-text); font-size: 15px; font-weight: 800; }
.steps ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.steps li { display: flex; gap: 16px; margin: 0; padding: 18px 20px; background: var(--s-panel); border: 1px solid var(--s-panel); border-radius: var(--s-radius); }
.n { flex: none; display: grid; place-items: center; width: 32px; height: 32px; background: var(--s-accent); color: var(--s-on-accent); font-weight: 900; border-radius: var(--s-radius); }
.steps b { font-size: 16px; font-weight: 800; }
.steps p { margin: 4px 0 0; color: var(--s-soft2); font-size: 15px; line-height: 1.55; }
.help { margin-top: 16px; color: var(--s-muted); font-size: 14px; }
@media (max-width: 640px) { .card { flex-wrap: wrap; gap: 14px; padding: 16px; } .icon { width: 60px; height: 60px; } .side { width: 100%; } .t { font-size: 32px !important; } }
</style>
