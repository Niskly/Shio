import type { DefaultTheme } from 'vitepress'

const sidebar: DefaultTheme.SidebarMulti = {
  '/docs/': [
    {
      text: 'Start',
      items: [
        { text: 'Download', link: '/docs/download' },
        { text: 'Chrome extension', link: '/docs/extension' },
        { text: 'Getting started', link: '/docs/' },
        { text: 'Install and update', link: '/docs/install' },
      ],
    },
    {
      text: 'Using Shio',
      items: [
        { text: 'Manga, anime and novels', link: '/docs/modes' },
        { text: 'Reader', link: '/docs/reader' },
        { text: 'Anime player', link: '/docs/player' },
        { text: 'Downloads and the Shio folder', link: '/docs/downloads' },
        { text: 'Notifications', link: '/docs/notifications' },
        { text: 'Widgets and shortcuts', link: '/docs/widgets' },
      ],
    },
    {
      text: 'Sources',
      items: [
        { text: 'Extension repos', link: '/docs/repos' },
        { text: 'Extensions and repos', link: '/docs/extensions' },
      ],
    },
    {
      text: 'Your data',
      items: [
        { text: 'Account and sync', link: '/docs/sync' },
        { text: 'Backups and import', link: '/docs/backups' },
        { text: 'Profiles and app lock', link: '/docs/profiles' },
      ],
    },
    {
      text: 'Help',
      items: [
        { text: 'FAQ', link: '/docs/faq' },
        { text: 'Troubleshooting', link: '/docs/troubleshooting' },
      ],
    },
  ],
}

export default sidebar
