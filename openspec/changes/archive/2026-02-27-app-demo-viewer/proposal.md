## Why

The `app-demo` backend is a reference application server for the Sylvia-IoT platform, but it has
no companion GUI plugin. A frontend plugin using React (instead of Vue/Quasar) also validates that
the shell's MFE architecture is framework-agnostic and not limited to the Vue ecosystem.

## What Changes

- Introduce a new `app-demo/` plugin directory with a React + Vite standalone build
- Add a single route `/app-demo` that registers under the shell's `applications` category
- Provide a three-tab page: Dashboard (sensor gauges), UL Data viewer, and DL Data viewer with
  send capability

## Capabilities

### New Capabilities

- `app-demo/dashboard`: Decoded sensor gauge display — fetches the latest uplink record, parses the 7-byte
  binary payload, and renders three gauges: Temperature, Humidity, Pressure
- `app-demo/ul-data`: Uplink data table — shows the 100 most recent uplink records with hex/text toggle for
  the payload field
- `app-demo/dl-data`: Downlink data table with send dialog — shows the 100 most recent downlink records with
  hex/text toggle, plus a dialog to compose and send a new downlink payload via POST

### Modified Capabilities

<!-- none - this is a new plugin with no existing specs -->

## Impact

- New plugin directory `app-demo/`; no changes to the shell or backend
- Requires `window.config.appDemo.baseUrl` to be set in the shell's `public/js/config.js`
- React and all UI dependencies (including ECharts for gauges) are **bundled** into `plugin.js`;
  they are not provided by the shell
- No new backend endpoints needed; uses the existing `app-demo` read and send APIs
