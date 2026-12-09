import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import DownloadPage from './components/DownloadPage.vue'
import ExtensionPage from './components/ExtensionPage.vue'
import Home from './components/Home.vue'
import RepoList from './components/RepoList.vue'
import Layout from './Layout.vue'
import './styles/vars.css'
import './styles/site.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('DownloadPage', DownloadPage)
    app.component('ExtensionPage', ExtensionPage)
    app.component('RepoList', RepoList)
  },
} satisfies Theme
