import { readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineLoader } from 'vitepress'

/** release.json + shio.apk at the repo root (the same files the app's updater reads). */
export interface AppRelease {
  version: string
  versionCode: number
  date: string
  minAndroid: string
  notes: string[]
  sizeMb: number | null
  /** every release, newest first (website/src/releases.json + the current release.json) */
  releases: { version: string, versionCode: number, date: string, notes: string[] }[]
}

declare const data: AppRelease
export { data }

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../..')

export default defineLoader({
  watch: [resolve(root, 'release.json'), resolve(root, 'website/src/releases.json')],
  load(): AppRelease {
    let r: any = {}
    try { r = JSON.parse(readFileSync(resolve(root, 'release.json'), 'utf8').replace(/^\uFEFF/, '')) }
    catch {}
    let sizeMb: number | null = null
    try { sizeMb = Math.round(statSync(resolve(root, 'shio.apk')).size / 1048576) }
    catch {}
    const notes = Array.isArray(r.notes) ? r.notes : r.notes ? String(r.notes).split('\n') : []
    let releases: AppRelease['releases'] = []
    try { releases = JSON.parse(readFileSync(resolve(root, 'website/src/releases.json'), 'utf8')) }
    catch {}
    if (r.version && !releases.some(x => x.version === r.version))
      releases.unshift({ version: r.version, versionCode: r.versionCode ?? 0, date: String(r.date ?? '').slice(0, 10), notes })
    releases.sort((a, b) => (b.versionCode ?? 0) - (a.versionCode ?? 0))
    return {
      releases,
      version: r.version ?? '1.0.0',
      versionCode: r.versionCode ?? 1,
      date: r.date ?? '',
      minAndroid: r.min_android ?? '8.0',
      notes,
      sizeMb,
    }
  },
})
