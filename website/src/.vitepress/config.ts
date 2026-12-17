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
  // Cream (day) by default like the app; the navbar button switches to Black (night), stored by VitePress
  appearance: true,
  title,
  titleTemplate: ':title | Shio',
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
  // /shio.apk = a Netlify redirect to the APK on GitHub (website/src/public/_redirects)
  transformHead: ({ pageData }) => {
    const url = `${hostname}/${pageData.relativePath.replace(/((^|\/)index)?\.md$/, '$2')}`
    const t = pageData.frontmatter.title ? `${pageData.frontmatter.title} | Shio` : 'Shio'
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
