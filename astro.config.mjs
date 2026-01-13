import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://altimeter.com',
  integrations: [
    tailwind(),
    sitemap()
  ],
  output: 'static'
});