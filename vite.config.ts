import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  root: path.resolve(__dirname, 'client'),
  resolve: { alias: { '@': path.resolve(__dirname, 'client/src'),
    '@client': path.resolve(__dirname, 'client'),
  } },
  build: { outDir: path.resolve(__dirname, 'dist'), emptyOutDir: true },
  server: { host: '0.0.0.0' },
});
