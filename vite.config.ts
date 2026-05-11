import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  /**
   * Public base path for built assets. If CSS/JS 404 after deploy (unstyled HTML), set in
   * `.env.production`: `VITE_BASE=noee-aerospace` (no slashes) or `VITE_BASE=/noee-aerospace/`.
   */
  const raw = env.VITE_BASE?.trim();
  const base =
    !raw || raw === '/'
      ? '/'
      : `/${raw.replace(/^\/+|\/+$/g, '')}/`;
  return {
    base,
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      strictPort: false,
      host: true,
      open: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    preview: {
      port: 4173,
      host: true,
      open: true,
    },
  };
});
