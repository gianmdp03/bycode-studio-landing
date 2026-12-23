import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://studio.bycode.com.ar',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const url = new URL(page);
        const path = url.pathname;
        return !path.startsWith('/demos') && path !== '/404' && path !== '/404.html';
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
