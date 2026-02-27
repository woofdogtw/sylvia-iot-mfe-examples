## Context

This is a new, standalone plugin with no prior code. The shell is a Vue 3 + Quasar application
that loads external plugins as ES modules at runtime. The plugin interface expects Vue Router
`component` objects for each route. The shell provides `vue` at runtime via an import map
(`/assets/vue.js`); it does not provide React or any React-ecosystem libraries.

The backend (`app-demo`) exposes three REST endpoints: GET /uldata, GET /dldata, and POST /dldata.
All require Bearer token authentication, handled by `window.sylviaShell.httpClient`.

## Goals / Non-Goals

**Goals:**
- Demonstrate that the shell MFE architecture supports non-Vue/Quasar plugins
- Provide a working, production-quality frontend for the `app-demo` backend
- Keep the plugin fully self-contained — no changes to the shell or backend

**Non-Goals:**
- Real-time / auto-refresh (manual Refresh button only)
- Pagination (backend returns at most 100 items)
- Graceful degradation when `window.sylviaShell` is unavailable
- Theming integration with the shell's dark mode

## Decisions

### 1. React for all UI; Vite in library mode for build

React is chosen to demonstrate framework independence. Vite library mode with `format: 'es'` and
`fileName: () => 'plugin.js'` produces a single ES module output, matching the same build
convention as `lora-ifroglab`.

React and all dependencies (ReactDOM, ECharts) are **bundled** into `plugin.js`. The shell has no
mechanism to provide React at runtime, so externalization is not possible.

Bundle size will be larger than a Vue/Quasar plugin, but that is acceptable for an example.

### 2. Thin Vue wrapper component bridges Vue Router → React

The shell registers plugin routes using Vue Router, which calls `h(component)` to render them.
The plugin must export a valid Vue component object for each route.

The bridge is a minimal `defineComponent` from `vue` (available as an external via the shell's
import map):

```js
import { defineComponent, h, onUnmounted } from 'vue'
import { createRoot } from 'react-dom/client'

export default defineComponent({
  setup() {
    let root
    return {
      mount(el) { root = createRoot(el); root.render(h(App)) },
      unmount() { root?.unmount() },
    }
  },
  mounted() { this.mount(this.$el) },
  unmounted() { this.unmount() },
  render() { return h('div', { id: 'app-demo-root' }) },
})
```

`vue` is declared as an external in `vite.config.js` so it resolves via the shell's import map.
React and ReactDOM are NOT externalized — they are bundled.

### 3. Single React root; tabs managed by React state

The route mounts one React root into the Vue wrapper's div. All three tabs (Dashboard, UL Data,
DL Data) are rendered within that single React tree, with a `activeTab` state variable managing
which panel is shown.

This avoids multiple React roots with isolated state and event systems.

### 4. ECharts for gauge rendering (used directly, no wrapper library)

ECharts is used with `useRef` + `useEffect` in each gauge component, initializing and disposing
the chart instance in the standard ECharts imperative API pattern. The `echarts-for-react`
wrapper is not used, to minimize dependencies.

Only the gauge chart type is imported from ECharts to reduce bundle size:

```js
import * as echarts from 'echarts/core'
import { GaugeChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
echarts.use([GaugeChart, CanvasRenderer])
```

### 5. `window.sylviaShell.httpClient` from a custom React hook

A `useApi()` hook returns `{ base, http }` analogous to the Vue composable in `lora-ifroglab`:

```js
function useApi() {
  return {
    base: window.config?.appDemo?.baseUrl ?? '',
    http: window.sylviaShell.httpClient,
  }
}
```

All data fetching is done in `useEffect` blocks or button-click handlers using `http.get()` /
`http.post()`.

### 6. Send dialog implemented as a controlled React modal

The DL Data send dialog is a plain React modal (CSS `position: fixed` overlay) with four
controlled inputs: `networkCode`, `networkAddr`, format selector (`hex` / `text`), and `payload`.

Default values for `networkCode` and `networkAddr` are populated from the latest GET /uldata
result at the time the dialog opens. The dialog is co-located in the DL Data component.

No third-party dialog/modal library is used.

### 7. No React Router — all routing is delegated to the shell

The plugin registers a single route `/app-demo`. Navigation between tabs is internal state only.
React Router would conflict with the shell's Vue Router (hash history) and is unnecessary here.

## Risks / Trade-offs

- **Bundle size**: Bundling React + ReactDOM + ECharts produces a significantly larger `plugin.js`
  than a Vue/Quasar plugin that uses externals. Acceptable for a reference example.
- **`vue` as external**: The wrapper imports `vue` from the shell's import map. If the shell is
  served without the import map (e.g., older build), the plugin fails at load time. This is an
  explicit precondition documented in the plugin's README.
- **No error retry UI**: On API failure, an error message is shown inline. Users retry via the
  Refresh button. A dedicated error state is out of scope.
- **ECharts resize**: The gauge container may not resize automatically when the shell's layout
  changes. A `ResizeObserver` can be added per gauge if needed, but is out of scope here.

## Open Questions

<!-- none -->
