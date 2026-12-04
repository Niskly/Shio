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
}

declare const data: AppRelease
export { data }

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../..')

export default defineLoader({
  watch: [resolve(root, 'release.json')],
  load(): AppRelease {
    let r: any = {}
    try { r = JSON.parse(readFileSync(resolve(root, 'release.json'), 'utf8').replace(/^\uFEFF/, '')) }
    catch {}
    let sizeMb: number | null = null
    try { sizeMb = Math.round(statSync(resolve(root, 'shio.apk')).size / 1048576) }
    catch {}
    return {
      version: r.version ?? '1.0.0',
      versionCode: r.versionCode ?? 1,
      date: r.date ?? '',
      minAndroid: r.min_android ?? '8.0',
      notes: Array.isArray(r.notes) ? r.notes : r.notes ? String(r.notes).split('\n') : [],
      sizeMb,
    }
  },
})
