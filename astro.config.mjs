// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex'
import { unified } from '@astrojs/markdown-remark';

import expressiveCode from 'astro-expressive-code';
import mdx from '@astrojs/mdx';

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
      theme: 'vitesse-dark'
    }
  },

  integrations: [expressiveCode({
    themes: ['vitesse-dark']
  }
  ), mdx()],
});
