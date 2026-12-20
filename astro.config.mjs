import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://nyxara-s.github.io',integrations:[sitemap()]});