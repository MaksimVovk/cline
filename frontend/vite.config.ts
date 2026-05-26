import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    // Enable minification for smaller bundle size
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs in production
        drop_debugger: true,
      },
    },
    // Code splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue'],
        },
      },
    },
    // Limit chunk size warnings
    chunkSizeWarningLimit: 1500,
  },
  // Optimize dependencies pre-bundling
  optimizeDeps: {
    include: ['vue', 'axios'],
  },
});