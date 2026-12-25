# sylvia-iot-mfe-examples

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Example MFE (Micro Frontend) plugins for [sylvia-iot-gui](https://github.com/woofdogtw/sylvia-iot-gui-genai).

> **Note:** This project is also a practice ground for AI-assisted development using [Claude Code](https://claude.ai/claude-code) with a spec-driven workflow powered by [OpenSpec](https://github.com/Fission-AI/OpenSpec).

Each plugin is an ES module compiled to `dist/plugin.js` and loaded by the shell at runtime.

## Plugins

### lora-ifroglab

LoRa iFrogLab network provider data viewer.

- **Stack**: Vue 3 + Quasar v2 + Vite
- **Tabs**: UL Data, DL Data, Queue
- **Category**: `networks`

### app-demo

General application demo showing dashboard gauges, uplink data, and downlink data.

- **Stack**: React 19 + MUI + ECharts + Vite
- **Tabs**: Dashboard, UL Data, DL Data
- **Category**: `applications`

## Shell Integration

Plugins communicate with the shell via:

- `window.sylviaShell.httpClient` — authenticated HTTP client (token injection, 401 retry)
- `window.config.<pluginKey>.baseUrl` — runtime base URL configuration
- `sylvia-locale-change` CustomEvent — locale switching (`en-US` / `zh-TW`)

Vue/Quasar plugins import `vue` and `quasar` as externals provided by the shell via import map.
React plugins bundle their own runtime.

## Releases

Tagged releases publish pre-built plugin files:

- `plugin-app-demo.tar.xz` / `plugin-lora-ifroglab.tar.xz`: the `plugin-<name>.js` file of each plugin
- `sbom-app-demo.tar.xz` / `sbom-lora-ifroglab.tar.xz`: the software bill of materials of each plugin, in CycloneDX and SPDX formats. It lists the npm packages bundled into the plugin file; vue and quasar are provided by the shell.
- `VERSION` and `SHA256SUMS`

A daily workflow audits the npm packages of the latest release for security advisories.
