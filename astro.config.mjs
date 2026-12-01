// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://aarondanielsalinas.com',
  trailingSlash: 'never',
  // Static-first: every route is prerendered unless it opts out with
  // `export const prerender = false` (e.g. the future /api/contact endpoint).
  output: 'static',
  adapter: cloudflare({
    // Optimize images with Sharp at build time; no Cloudflare Images binding needed.
    imageService: 'compile',
  }),
  // No sessions in the MVP; avoids requiring a KV namespace.
  session: false,
  integrations: [mdx(), sitemap()],
  i18n: {
    // English at launch. Add 'es' here when Spanish content exists; existing
    // English URLs stay unprefixed and do not move.
    defaultLocale: 'en',
    locales: ['en'],
    routing: { prefixDefaultLocale: false },
  },
  build: { format: 'file' },
  vite: {
    plugins: [tailwindcss()],
  },
});
