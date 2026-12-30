import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  base: './', // the built site works at any address, not only at the root of a domain
  build: { outDir: 'build' }, // the folder Netlify publishes
  worker: { format: 'es' },
  test: { environment: 'jsdom', testTimeout: 60_000 },
});
