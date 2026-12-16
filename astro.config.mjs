import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lekatnama.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [mdx(), sitemap()],
});
