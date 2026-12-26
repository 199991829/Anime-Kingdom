import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    allowedHosts: ['.manus.computer', 'localhost', '127.0.0.1']
  }
});
