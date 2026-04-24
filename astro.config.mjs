// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
const isPages = process.env.DEPLOY_TARGET === 'github-pages';

export default defineConfig({
  site: isPages ? 'https://atassis.github.io' : 'https://mk-group15.ru',
  base: isPages ? '/mk-group-redesign-demo' : '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
