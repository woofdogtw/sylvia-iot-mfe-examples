## 1. Version Bump

- [x] 1.1 Update `version` to `0.1.1` in `app-demo/package.json`
- [x] 1.2 Update `version` to `0.1.1` in `lora-ifroglab/package.json`

## 2. `app-demo/package.json` Dependencies

- [x] 2.1 Update `react` from `^19.0.0` to `^19.2.4`
- [x] 2.2 Update `react-dom` from `^19.0.0` to `^19.2.4`
- [x] 2.3 Update `@mui/material` from `^7.3.8` to `^7.3.9`
- [x] 2.4 Update `@vitejs/plugin-react` from `^4.3.4` to `^6.0.1`
- [x] 2.5 Update `vite` from `^6.2.0` to `^8.0.1`
- [x] 2.6 Run `npm install` in `app-demo/` to update `package-lock.json`

## 3. `lora-ifroglab/package.json` Dependencies

- [x] 3.1 Update `quasar` from `^2.17.4` to `^2.18.7`
- [x] 3.2 Update `vue` from `^3.5.13` to `^3.5.30`
- [x] 3.3 Update `@vitejs/plugin-vue` from `^5.2.1` to `^6.0.5`
- [x] 3.4 Update `vite` from `^6.2.0` to `^8.0.1`
- [x] 3.5 Run `npm install` in `lora-ifroglab/` to update `package-lock.json`

## 4. CI: `release.yaml`

- [x] 4.1 Update `node-version` from `'22'` to `'24'`
- [x] 4.2 Update `actions/checkout` from `v4` to `v6`
- [x] 4.3 Update `actions/setup-node` from `v4` to `v6`
- [x] 4.4 Update `GHR_VER` from `v0.17.0` to `v0.18.0`
- [x] 4.5 Rename plugin-app-demo tarball: `plugin-app-demo-$TAG.tar` → `plugin-app-demo.tar` (and `.tar.xz`)
- [x] 4.6 Rename plugin-lora-ifroglab tarball: `plugin-lora-ifroglab-$TAG.tar` → `plugin-lora-ifroglab.tar` (and `.tar.xz`)

## 5. Verification

- [x] 5.1 Run `npm run build` in `app-demo/` — build succeeds and `dist/plugin.js` is produced
- [x] 5.2 Run `npm run build` in `lora-ifroglab/` — build succeeds and `dist/plugin.js` is produced
