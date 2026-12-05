## Context

The shell (sylvia-iot-gui) v0.1.3 adapts to sylvia-iot-core v0.5. Its proposal says the external plugin interface is unchanged. The example backends in sylvia-iot-examples v0.5 keep their HTTP routes and response shapes; their timestamp strings are still RFC 3339 with milliseconds. This repository therefore only needs maintenance updates.

## Goals / Non-Goals

**Goals:**
- Match the shell's CI runtime: Ubuntu 26.04, Node.js 26, and the same action and `ghr` versions
- Upgrade npm dependencies to their latest versions
- Clear all `npm audit` findings
- Bump both plugins to 0.1.2

**Non-Goals:**
- Any change to plugin source or behavior

## Decisions

### 1. Match the shell's CI versions
Plugins are built and released next to the shell, so using the same runner image, Node.js and action versions avoids differences between the two pipelines.

### 2. Upgrade echarts to 6 now
v0.1.1 deferred echarts 6 because of breaking changes. It is pulled in now because GHSA-fgmj-fm8m-jvvx (XSS, moderate) is only fixed in 6.1.0. `Gauge.jsx` uses only `echarts/core`, `GaugeChart` and `CanvasRenderer`, with fully explicit series options (colors, label colors, sizes). Most echarts 6 breaking changes are default theme changes, which barely affect it.

### 3. Upgrade MUI to 9
Material UI went from v7 straight to v9, skipping v8 to align version numbers with MUI X, so this is a single major step. The v9 breaking changes are mostly removals of APIs deprecated in v7 (`inputProps`, `PaperProps`, `componentsProps`, `disableEscapeKeyDown`, Box system props, and similar). app-demo uses only basic props and `sx`, and none of the removed APIs. Its peer dependencies (React 17–19, Emotion 11) are unchanged. Behavior changes that affect the app:
- `<TextField select>` renders its label as a `<div>` instead of a `<label>`.
- Tabs keyboard navigation now uses a roving `tabindex`.

### 4. Keep vue/quasar versions in step with the shell
lora-ifroglab marks `vue` and `quasar` as external (the shell provides them through the import map), so its devDependency versions match the shell's (`vue` ^3.5.47, `quasar` ^2.36.0).

## Risks / Trade-offs

- **echarts 6 / MUI 9 visual differences** → The build passes. Check every tab visually in the shell before tagging.
- **MUI 9 browser support** → Requires Chrome 117, Edge 121, Firefox 121 or Safari 17 (previously Chrome 109, Firefox 115, Safari 15.4). This applies to the browser that opens the shell, not to the device running sylvia-iot.

## Migration Plan

1. Update `release.yaml`
2. Update both `package.json` files, then run `npm install` and `npm audit fix`
3. Verify `npm run build` in both plugins and that `npm audit` reports 0 vulnerabilities
4. Check every app-demo tab (gauges, tables, send dialog) in the shell
5. Tag `v0.1.2`
