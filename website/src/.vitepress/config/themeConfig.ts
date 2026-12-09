import type { DefaultTheme } from 'vitepress'
import nav from './navigation/navbar'
import sidebar from './navigation/sidebar'

const themeConfig: DefaultTheme.Config = {
  siteTitle: 'Shio',
  nav,
  sidebar,
  outline: { level: [2, 3], label: 'On this page' },
  search: { provider: 'local' },
  docFooter: { prev: 'Previous', next: 'Next' },
  socialLinks: [{ icon: 'github', link: 'https://github.com/Niskly/Shio' }],
  externalLinkIcon: false,
}

export default themeConfig
