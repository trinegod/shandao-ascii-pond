import {defineConfig} from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        pond: 'index.html',
        buddha: 'buddha.html',
        waterfall: 'waterfall.html',
      },
    },
  },
});
