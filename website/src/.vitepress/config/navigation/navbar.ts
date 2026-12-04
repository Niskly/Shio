import type { DefaultTheme } from 'vitepress'

const nav: DefaultTheme.NavItem[] = [
  { text: 'Guides', link: '/docs/', activeMatch: '^/docs/(?!download|repos)' },
  { text: 'Repos', link: '/docs/repos', activeMatch: '^/docs/repos' },
  { text: 'Download', link: '/docs/download', activeMatch: '^/docs/download' },
]

export default nav
