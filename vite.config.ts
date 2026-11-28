import {defineConfig} from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        pond: 'index.html',
        waterfall: 'waterfall.html',
      },
    },
  },
});
