import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.saymanrifat.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
