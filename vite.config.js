import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: { copyPublicDir: !isSsrBuild },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:3001' },
  },
}));
