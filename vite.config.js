import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        weddings: resolve(process.cwd(), 'weddings.html'),
        corporate: resolve(process.cwd(), 'corporate.html')
      }
    }
  }
});
