// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex'
import { unified } from '@astrojs/markdown-remark';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  markdown: {
    processor: unified(
      {
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
      }
    ),
    shikiConfig:{
      theme: 'ayu-dark'
    }
  },
});

