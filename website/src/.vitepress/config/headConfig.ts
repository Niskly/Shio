import type { HeadConfig } from 'vitepress'

const headConfig: HeadConfig[] = [
  // first visit = Cream, whatever the system says (VitePress reads this key right after)
  ['script', {}, "try{if(!localStorage.getItem('vitepress-theme-appearance'))localStorage.setItem('vitepress-theme-appearance','light')}catch(e){}"],
  ['meta', { name: 'darkreader-lock' }],
  ['meta', { name: 'theme-color', content: '#f3eee7' }],
  ['meta', { name: 'msapplication-TileColor', content: '#f3eee7' }],
  ['meta', { name: 'color-scheme', content: 'light dark' }],
  ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1, interactive-widget=resizes-content' }],
  ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }],
  ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
  ['link', { rel: 'manifest', href: '/site.webmanifest' }],
  ['link', { rel: 'preload', href: '/fonts/PermanentMarker.ttf', as: 'font', type: 'font/ttf', crossorigin: '' }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ['meta', { property: 'og:site_name', content: 'Shio' }],
  ['meta', { property: 'og:locale', content: 'en_US' }],
  ['meta', { property: 'og:type', content: 'website' }],
]

export default headConfig
