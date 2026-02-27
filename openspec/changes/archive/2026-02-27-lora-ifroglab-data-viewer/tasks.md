## 1. Project Scaffold

- [x] 1.1 Init Quasar project (`npm create quasar`): app name `mfe-lora-ifroglab`, Vue 3, Options API, no TypeScript, no ESLint (configure separately)
- [x] 1.2 Configure `quasar.config.js`: set `build.format` to `esm` and mark `vue` and `quasar` as externals
- [x] 1.3 Add `.gitignore` (already present), verify `dist/` and `node_modules/` are excluded
- [x] 1.4 Install dependencies: `npm install`

## 2. Plugin Entry Point

- [x] 2.1 Create `src/index.js` exporting the plugin descriptor (`id`, `name`, `category`, `order`, `routes`, `menuItems`)
- [x] 2.2 Verify route path is `/lora-ifroglab`, parent is `root`, component is `IndexPage`
- [x] 2.3 Verify menu item has icon `cell_tower` and order `100`

## 3. API Composable

- [x] 3.1 Create `src/composables/useApi.js` returning `{ base, http }` where `base = window.config?.loraIfroglab?.baseUrl` and `http = window.sylviaShell.httpClient`

## 4. i18n

- [x] 4.1 Create `src/i18n/en-US.js` with all `loraIfroglab.*` keys (tabUldata, tabDldata, tabQueue, time, nodeId, data, rssi, pub, sent)
- [x] 4.2 Create `src/i18n/zh-TW.js` with the same keys in Traditional Chinese
- [x] 4.3 Rewrite `src/composables/useLocale.js` to be reactive: use Vue `ref` seeded from `localStorage.getItem('locale')`, listen to `sylvia-locale-change` CustomEvent on `window` via `onMounted`/`onUnmounted`, expose `t(key)` computed from current locale

## 5. Pages

- [x] 5.1 Create `src/pages/Index.vue`: `q-tabs` (align left) + `q-tab-panels` (animated) with three panels; default tab `uldata`
- [x] 5.2 Create `src/pages/UlData.vue`: toolbar with Refresh button (disabled while loading); header row + `q-list` showing `time`, `networkAddr`, `data`, `rssi`; fetch on mount, sort by `time` desc
- [x] 5.3 Create `src/pages/DlData.vue`: toolbar with Refresh button (disabled while loading); header row + `q-list` showing `time`, `pub`, `sent`, `networkAddr`, `data`; fetch on mount, sort by `pub` desc
- [x] 5.4 Create `src/pages/Queue.vue`: toolbar with `q-input` (nodeId) + Refresh button (disabled when input empty or loading); header row + `q-list` showing `time`, `pub`, `networkAddr`, `data`; no fetch on mount; fetch on Refresh click; sort by `pub` desc
- [x] 5.5 Add `q-notify` error handling in all three page components for non-401 API failures

## 6. Quasar Component Registration

- [x] 6.1 Import and locally register Quasar components in each page's `components: {}` option; the shell's `quasar.js` exports all components but does not globally register them (no `framework.components` in shell config)
  - `Index.vue`: `QCard, QTabs, QTab, QTabPanels`
  - `UlData.vue`: `QTabPanel, QToolbar, QSpace, QBtn, QTooltip, QSeparator, QList, QItem`
  - `DlData.vue`: `QTabPanel, QToolbar, QSpace, QBtn, QTooltip, QSeparator, QList, QItem`
  - `Queue.vue`: `QTabPanel, QToolbar, QInput, QSpace, QBtn, QTooltip, QSeparator, QList, QItem`

## 7. Build Verification

- [x] 7.1 Run `quasar build` and confirm `dist/plugin.js` is generated as an ES module
- [x] 7.2 Confirm `vue` and `quasar` are not included in the bundle (check bundle size or inspect output)
