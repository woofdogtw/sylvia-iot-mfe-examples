## 1. Project Scaffold

- [x] 1.1 Create `app-demo/` directory; init project with `npm create vite@latest` (React, JavaScript, no TypeScript)
- [x] 1.2 Configure `vite.config.js`: lib mode, `entry: 'src/index.js'`, `formats: ['es']`, `fileName: () => 'plugin.js'`; mark `vue` as external; add `define: { 'process.env.NODE_ENV': JSON.stringify('production') }` so React uses its production build in library mode
- [x] 1.3 Install runtime dependencies: `react`, `react-dom`, `echarts`, `@mui/material`, `@emotion/react`, `@emotion/styled`
- [x] 1.4 Verify `npm run build` produces `dist/plugin.js` as an ES module

## 2. Plugin Entry Point

- [x] 2.1 Create `src/index.js` exporting the plugin descriptor: `id: 'app-demo'`, `name: 'App Demo'`, `category: 'applications'`, `order: 100`, `routes`, `menuItems`
- [x] 2.2 Create `src/VueWrapper.js`: a `defineComponent` (from `vue` external) that mounts a React root into `this.$el` on `mounted()` and calls `root.unmount()` on `unmounted()`
- [x] 2.3 Verify route path is `/app-demo`, parent is `root`, component is the Vue wrapper; menu item has icon `apps`

## 3. API Hook

- [x] 3.1 Create `src/hooks/useApi.js` returning `{ base, http }` where `base = window.config?.appDemo?.baseUrl ?? ''` and `http = window.sylviaShell.httpClient`

## 4. i18n

- [x] 4.1 Create `src/i18n/index.js` with `en-US` and `zh-TW` dictionaries covering all UI strings (tabs, columns, gauges, buttons, dialog fields, error messages, status labels, format labels)
- [x] 4.2 Create `src/hooks/useLocale.js`: React hook using `useState` seeded from `localStorage.getItem('locale')`; listens to `sylvia-locale-change` CustomEvent via `useEffect`; returns `t(key)` function for current locale

## 5. Shared Utilities

- [x] 5.1 Create `src/utils/time.js`: export `formatLocalTime(isoString)` → converts ISO 8601 to local time string `YYYY/MM/DD hh:mm:ss`
- [x] 5.2 Create `src/utils/hex.js`: export `hexToText(hex)` → decodes hex string to UTF-8 text, replacing non-printable bytes with `·`; export `textToHex(str)` → encodes UTF-8 string to hex

## 6. Dashboard Tab

- [x] 6.1 Create `src/components/Gauge.jsx`: accepts `{ title, value, min, max, colorIntervals, unit }` props; initializes an ECharts gauge instance via `useRef`; disposes on unmount; title uses `t()` for i18n
- [x] 6.2 Create `src/pages/Dashboard.jsx`: fetches GET /uldata on mount using `setInterval` (1000 ms); stores interval id in a `useRef`; clears interval in `useEffect` cleanup function
- [x] 6.3 Implement payload decode in `Dashboard.jsx`: parse `data[0].data` (14-char hex, big-endian) into Temperature (`(175×raw)/65536−45`), Humidity (`(100×raw)/65536`), Pressure (`raw/4096`); read `data[0].rssi` directly; round all values to 1 decimal place
- [x] 6.4 Render four `<Gauge>` components with the specs: Temperature (0–40 °C), Humidity (20–100 %), Pressure (870–1084 hPa), RSSI (−160–0 dBm); pass correct `colorIntervals` arrays per spec
- [x] 6.5 Handle edge cases: empty response → gauges show minimum; missing/invalid `data` field → gauges show minimum; absent `rssi` → RSSI gauge shows −160; API error → MUI `Alert` component

## 7. UL Data Tab

- [x] 7.1 Create `src/pages/UlData.jsx`: fetches GET /uldata on mount; renders MUI `Table` with columns Time, Network Code, Network Addr, Data, RSSI; sorts by `time` descending; all labels use `t()`
- [x] 7.2 Format Time column using `formatLocalTime()`; display `—` when `rssi` is absent
- [x] 7.3 Add hex/text toggle via MUI `Checkbox`+`FormControlLabel` (default hex); apply `hexToText()` when text mode is active; MUI `Button` for Refresh, disabled during fetch

## 8. DL Data Tab

- [x] 8.1 Create `src/pages/DlData.jsx`: fetches GET /dldata on mount; renders MUI `Table` with columns Time, Network Code, Network Addr, Data, Status; sorts by `time` descending; all labels use `t()`
- [x] 8.2 Format Time column using `formatLocalTime()`; map `status` field via `t()`: 0 → success, negative → processing, positive → error
- [x] 8.3 Add hex/text toggle via MUI `Checkbox`+`FormControlLabel` (default hex); MUI `Button` for Refresh, disabled during fetch
- [x] 8.4 Add "Send" MUI `Button` (top-right); clicking it opens MUI `Dialog`; pre-populate Network Code and Network Addr from the latest GET /uldata result (`data[0]`) stored in component state
- [x] 8.5 Implement send dialog: MUI `TextField` for Network Code and Network Addr; MUI `Select` for format (hex/text); MUI `TextField` for Payload; Submit disabled when any required field is empty
- [x] 8.6 On Submit: if format is "Text", convert payload using `textToHex()`; call POST /dldata with `{ data: { networkCode, networkAddr, data } }`; on 204 close dialog and refresh table; on error show inline message inside dialog

## 9. Main App Component

- [x] 9.1 Create `src/App.jsx`: renders three MUI `Tabs`+`Tab` (Dashboard, UL Data, DL Data) with labels from `t()`; manages `activeTab` state; shares latest uldata result as state lifted to `App` so DL Data can access it for Send dialog defaults
- [x] 9.2 Ensure Dashboard unmount (tab switch) correctly clears its interval by verifying no further API calls are made after leaving the tab

## 10. Build Verification

- [x] 10.1 Run `npm run build` and confirm `dist/plugin.js` is generated as an ES module
- [x] 10.2 Confirm `react`, `react-dom`, `echarts`, and `@mui/material` ARE included in the bundle (not external); bundle is ~1.1 MB / gzip ~297 KB (expected: MUI + ECharts + React, all tree-shaken)
- [x] 10.3 Confirm `vue` is NOT included in the bundle (it is external)
