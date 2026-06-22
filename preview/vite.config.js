import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite bundles this config, so ESM syntax is fine even though the package is CommonJS.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
});
