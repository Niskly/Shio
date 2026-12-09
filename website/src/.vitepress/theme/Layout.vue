<script setup lang="ts">
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed, onBeforeUnmount, onMounted } from 'vue'
import SiteFooter from './components/SiteFooter.vue'

const { frontmatter, page } = useData()
// docs pages have the sidebar; every other page gets the big footer
// search box: the phone's back gesture closes it (one history entry while it's open)
let obs: MutationObserver | undefined
let open = false
function closeSearch() { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) }
function onPop() { if (open) { open = false; closeSearch() } }
onMounted(() => {
  obs = new MutationObserver(() => {
    const now = !!document.querySelector('.VPLocalSearchBox')
    if (now && !open) { open = true; history.pushState({ ...(history.state || {}), shioSearch: 1 }, '') }
    else if (!now && open) { open = false; if (history.state?.shioSearch) history.back() }
  })
  obs.observe(document.body, { childList: true })
  window.addEventListener('popstate', onPop)
})
onBeforeUnmount(() => { obs?.disconnect(); window.removeEventListener('popstate', onPop) })

const showFooter = computed(() => !page.value.relativePath.startsWith('docs/') && frontmatter.value.footer !== false)
</script>

<template>
  <svg class="shio-filters" width="0" height="0" aria-hidden="true" focusable="false">
    <!-- day theme: inverted black/cream → cream paper. White → #f3e9d2, and the inverted cream (#0c162d) → pure black -->
    <filter id="shio-cream" color-interpolation-filters="sRGB">
      <feComponentTransfer>
        <feFuncR type="linear" slope="1" intercept="-0.047059" />
        <feFuncG type="linear" slope="1" intercept="-0.086275" />
        <feFuncB type="linear" slope="1" intercept="-0.176471" />
      </feComponentTransfer>
    </filter>
  </svg>
  <DefaultTheme.Layout>
    <template #layout-bottom>
      <SiteFooter v-if="showFooter" />
    </template>
  </DefaultTheme.Layout>
</template>
