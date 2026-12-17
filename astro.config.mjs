// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// SITE and BASE are set by the GitHub Pages workflow (actions/configure-pages).
// For a repo named <org>.github.io, or once a custom domain is connected, BASE is "/".
export default defineConfig({
  site: process.env.SITE || 'https://example.github.io',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
