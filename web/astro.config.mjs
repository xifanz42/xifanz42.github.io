import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://xifanz42.github.io',
  integrations: [react()],
  output: 'static',
  publicDir: './public',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { format: 'directory' },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
