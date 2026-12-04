<script setup lang="ts">
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed } from 'vue'
import SiteFooter from './components/SiteFooter.vue'

const { frontmatter, page } = useData()
// docs pages have the sidebar; every other page gets the big footer
const showFooter = computed(() => !page.value.relativePath.startsWith('docs/') && frontmatter.value.footer !== false)
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-bottom>
      <SiteFooter v-if="showFooter" />
    </template>
  </DefaultTheme.Layout>
</template>
