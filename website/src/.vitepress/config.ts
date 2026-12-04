import { copyFileSync, existsSync } from 'node:fs'
import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vitepress'
import headConfig from './config/headConfig'
import markdownConfig from './config/markdownConfig'
import themeConfig from './config/themeConfig'

const title = 'Shio'
const description = 'Shio for Android: read manga, watch anime and read light novels in one black and white app. Extensions, sync, downloads, widgets.'
const env = loadEnv('', process.cwd())
const hostname: string = env.VITE_HOSTNAME || 'http://localhost:4173'

export default defineConfig({
  outDir: '../dist',
  cleanUrls: true,
  lastUpdated: false,
  // dark by default; the navbar button flips to light (stored by VitePress)
  appearance: 'dark',
  title,
  titleTemplate: ':title · Shio',
  description,
  sitemap: { hostname },
  head: headConfig,
  markdown: markdownConfig,
  themeConfig,
  vite: {
    resolve: {
      // the theme switch = our moon / sun button (navbar + mobile menu)
      alias: [{ find: /^.*\/VPSwitchAppearance\.vue$/, replacement: fileURLToPath(new URL('./theme/components/ThemeButton.vue', import.meta.url)) }],
    },
  },
  // the APK next to the site (same origin): the Download button saves it straight away, from the host's CDN
  buildEnd: (site) => {
    const apk = fileURLToPath(new URL('../../../shio.apk', import.meta.url))
    if (existsSync(apk)) copyFileSync(apk, `${site.outDir}/shio.apk`)
  },
  transformHead: ({ pageData }) => {
    const url = `${hostname}/${pageData.relativePath.replace(/((^|\/)index)?\.md$/, '$2')}`
    const t = pageData.frontmatter.title ? `${pageData.frontmatter.title} · Shio` : 'Shio'
    const d = pageData.frontmatter.description || description
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: t }],
      ['meta', { property: 'og:description', content: d }],
      ['meta', { property: 'og:image', content: `${hostname}/img/og.png` }],
      ['meta', { name: 'twitter:image', content: `${hostname}/img/og.png` }],
    ]
  },
})
