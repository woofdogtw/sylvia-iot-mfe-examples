## Why

sylvia-iot-core and sylvia-iot-examples have moved to v0.5, and the sylvia-iot-gui shell is moving to v0.1.3 to support them. Neither change touches what these plugins depend on:

- The example backends keep the same HTTP APIs (`/{base}/api/v1/data/uldata`, `dldata`, `queue/{network_addr}`) and response formats. The new `format` option only selects the MQ message format (`json` or `protobuf`).
- The shell's external plugin interface (`window.sylviaShell.httpClient`, the `sylvia-locale-change` event, import-mapped `vue` 3.5 and `quasar` 2.x) is unchanged.

So no source changes are needed. This release only keeps dependencies and CI in step with the shell, and fixes the npm audit findings.

## What Changes

### `release.yaml` (matches the shell's v0.1.3 workflow)
- `runs-on`: `ubuntu-24.04` → `ubuntu-26.04`
- Node.js: 24 → 26
- `actions/checkout`: v6 → v7
- `actions/setup-node`: v6 → v7
- `GHR_VER`: v0.18.0 → v0.18.6

### `app-demo/package.json`
- Version 0.1.1 → 0.1.2
- `react` + `react-dom`: ^19.2.4 → ^19.3.1
- `@mui/material`: ^7.3.9 → ^9.6.0 (major; MUI skipped v8, so this is a single major step)
- `echarts`: ^5.6.0 → ^6.1.0 (major; fixes the XSS advisory GHSA-fgmj-fm8m-jvvx, which has no fix on 5.x)
- `@vitejs/plugin-react`: ^6.0.1 → ^6.3.1
- `vite`: ^8.0.1 → ^8.4.1
- Lockfile: transitive `yaml` 1.10.2 → 1.10.3 (GHSA-48c2-rrv3-qjmp)

### `lora-ifroglab/package.json`
- Version 0.1.1 → 0.1.2
- `quasar`: ^2.18.7 → ^2.36.0 (same as the shell)
- `vue`: ^3.5.30 → ^3.5.47 (same as the shell)
- `@vitejs/plugin-vue`: ^6.0.5 → ^6.1.1
- `vite`: ^8.0.1 → ^8.4.1

### `README.md`
- app-demo stack: "React 18" → "React 19" (out of date since 0.1.1)

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

_(none)_

## Impact

- **Files**: `.github/workflows/release.yaml`, both `package.json` / `package-lock.json`, `README.md`
- **Risk**: Low. Two major bumps: echarts 6 is used for one gauge series with explicit options, and MUI 9 removes only deprecated APIs that app-demo does not use. MUI 9 also raises the minimum supported browsers to Chrome 117, Edge 121, Firefox 121 and Safari 17.
