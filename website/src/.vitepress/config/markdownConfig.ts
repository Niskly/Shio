import type { MarkdownOptions } from 'vitepress'
import { attrs } from '@mdit/plugin-attrs'

const markdownConfig: MarkdownOptions = {
  config: (md) => {
    md.use(attrs)
  },
}

export default markdownConfig
