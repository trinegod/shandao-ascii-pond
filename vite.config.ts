import {defineConfig} from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        pond: 'index.html',
        buddha: 'buddha.html',
        gold: 'buddha-gold.html',
        waterfall: 'waterfall.html',
      },
    },
  },
});
