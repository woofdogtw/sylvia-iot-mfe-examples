## 1. Version Bump

- [x] 1.1 Update `version` to `0.1.2` in `app-demo/package.json`
- [x] 1.2 Update `version` to `0.1.2` in `lora-ifroglab/package.json`

## 2. `app-demo` Dependencies

- [x] 2.1 Update `react` and `react-dom` from `^19.2.4` to `^19.3.1`
- [x] 2.2 Update `@mui/material` from `^7.3.9` to `^9.6.0`
- [x] 2.3 Update `echarts` from `^5.6.0` to `^6.1.0`
- [x] 2.4 Update `@vitejs/plugin-react` from `^6.0.1` to `^6.3.1`
- [x] 2.5 Update `vite` from `^8.0.1` to `^8.4.1`
- [x] 2.6 Run `npm install` and `npm audit fix` to update `package-lock.json`

## 3. `lora-ifroglab` Dependencies

- [x] 3.1 Update `quasar` from `^2.18.7` to `^2.36.0`
- [x] 3.2 Update `vue` from `^3.5.30` to `^3.5.47`
- [x] 3.3 Update `@vitejs/plugin-vue` from `^6.0.5` to `^6.1.1`
- [x] 3.4 Update `vite` from `^8.0.1` to `^8.4.1`
- [x] 3.5 Run `npm install` to update `package-lock.json`

## 4. CI: `release.yaml`

- [x] 4.1 Update `runs-on` from `ubuntu-24.04` to `ubuntu-26.04`
- [x] 4.2 Update `node-version` from `'24'` to `'26'`
- [x] 4.3 Update `actions/checkout` from `v6` to `v7`
- [x] 4.4 Update `actions/setup-node` from `v6` to `v7`
- [x] 4.5 Update `GHR_VER` from `v0.18.0` to `v0.18.6`

## 5. Docs

- [x] 5.1 README: app-demo stack "React 18" → "React 19"

## 6. Verification

- [x] 6.1 `npm run build` in `app-demo/` succeeds and produces `dist/plugin.js` (`vue` stays external)
- [x] 6.2 `npm run build` in `lora-ifroglab/` succeeds and produces `dist/plugin.js` (`vue` and `quasar` stay external)
- [x] 6.3 `npm audit` reports 0 vulnerabilities in both plugins
- [ ] 6.4 Check every app-demo tab in the shell (echarts 6 gauges; MUI 9 tables, tabs, send dialog)
