import { defineComponent, h } from 'vue'
import { createRoot } from 'react-dom/client'
import { createElement } from 'react'
import App from './App.jsx'

// Thin Vue component that bridges Vue Router → React.
// The shell registers this as the route component; it mounts a single React
// root into the wrapper div on mount and cleans it up on unmount.
export default defineComponent({
  setup() {
    let root = null
    return {
      _mount(el) {
        root = createRoot(el)
        root.render(createElement(App))
      },
      _unmount() {
        root?.unmount()
        root = null
      },
    }
  },
  mounted() {
    this._mount(this.$el)
  },
  unmounted() {
    this._unmount()
  },
  render() {
    return h('div', { id: 'app-demo-root', style: 'height: 100%' })
  },
})
