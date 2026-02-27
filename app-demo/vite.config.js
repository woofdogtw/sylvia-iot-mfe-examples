import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vue is provided by the shell at runtime via import map; do NOT bundle it.
// React, ReactDOM, and ECharts are bundled into plugin.js.
export default defineConfig({
  plugins: [react()],
  // Replace Node.js globals that React references but the browser does not provide.
  // In library mode Vite does not substitute these automatically.
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: () => 'plugin.js',
    },
    rollupOptions: {
      external: ['vue'],
    },
  },
})
