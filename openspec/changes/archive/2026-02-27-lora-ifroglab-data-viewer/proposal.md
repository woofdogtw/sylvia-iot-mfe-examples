## Why

The lora-ifroglab project is a sample network server implementation using the iFrogLab
LoRa USB dongle, serving as a reference example for other network provider developers.
A companion GUI plugin demonstrates how to build a frontend for such a provider, allowing
operators to monitor uplink/downlink traffic and inspect queued downlink data.

## What Changes

- Introduce this plugin repository as a standalone Quasar MFE plugin
- Add a single route `/lora-ifroglab` that registers under the shell's `networks` category
- Provide a tabbed data-viewer page backed by the three existing backend read endpoints

## Capabilities

### New Capabilities

- `data-viewer`: Tabbed page showing UL data, DL data, and queued DL data for LoRa nodes

### Modified Capabilities

<!-- none - this is a new plugin with no existing specs -->

## Impact

- New plugin repo; no changes to the shell or backend
- Requires `window.config.loraIfroglab.baseUrl` to be set in the shell's `public/js/config.js`
- No new backend endpoints needed; read-only access to existing API
