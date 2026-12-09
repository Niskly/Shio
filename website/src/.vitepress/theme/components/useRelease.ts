import { onMounted, reactive } from 'vue'
import { data } from '../data/release.data'

/** served from GitHub Releases CDN — fast, no throttling */
export const APK_URL = 'https://github.com/Niskly/Shio/releases/latest/download/shio.apk'
export const REPO_URL = 'https://github.com/Niskly/Shio'
const LIVE = 'https://raw.githubusercontent.com/Niskly/Shio/main/release.json'

const state = reactive({ ...data })
let fetched = false

/** Release info: built into the page, then refreshed from GitHub (the APK can be newer than the site build). */
export function useRelease() {
  onMounted(async () => {
    if (fetched) return
    fetched = true
    try {
      const ctl = new AbortController()
      const t = setTimeout(() => ctl.abort(), 6000)
      const r = await fetch(`${LIVE}?t=${Date.now()}`, { signal: ctl.signal, cache: 'no-store' })
      clearTimeout(t)
      if (!r.ok) return
      const j = await r.json()
      if ((j.versionCode ?? 0) >= state.versionCode) {
        state.version = j.version ?? state.version
        state.versionCode = j.versionCode ?? state.versionCode
        state.date = j.date ?? state.date
        state.minAndroid = j.min_android ?? state.minAndroid
        state.notes = Array.isArray(j.notes) ? j.notes : state.notes
      }
    }
    catch {}
  })
  return state
}

export function prettyDate(d: string): string {
  if (!d) return ''
  const t = new Date(`${d}T12:00:00Z`)
  return Number.isNaN(t.getTime()) ? d : t.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })
}
