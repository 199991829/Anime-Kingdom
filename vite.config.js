import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Anime-Kingdom/',
  server: {
    allowedHosts: ['.manus.computer', 'localhost', '127.0.0.1']
  }
});
