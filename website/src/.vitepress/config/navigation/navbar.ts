import type { DefaultTheme } from 'vitepress'

const nav: DefaultTheme.NavItem[] = [
  { text: 'Guides', link: '/docs/', activeMatch: '^/docs/(?!download|repos|extension)' },
  { text: 'Repos', link: '/docs/repos', activeMatch: '^/docs/repos' },
  { text: 'Extension', link: '/docs/extension', activeMatch: '^/docs/extension' },
  { text: 'Download', link: '/docs/download', activeMatch: '^/docs/download' },
]

export default nav
