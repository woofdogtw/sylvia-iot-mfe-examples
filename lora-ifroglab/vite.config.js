import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vue and Quasar are provided by the shell at runtime; do NOT bundle them.
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: () => 'plugin.js',
    },
    rollupOptions: {
      external: ['vue', 'quasar'],
    },
  },
})
