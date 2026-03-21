## Why

Node.js 22 has entered Maintenance LTS while Node.js 24 is now Active LTS. The CI workflow should track the current Active LTS version. Several GitHub Actions and tools used in the workflow also have new major versions available. Several npm dependencies across both plugins have newer versions. Additionally, the release tarball filenames currently include the version tag, which requires callers to know the version before downloading.

## What Changes

### `release.yaml`
- Upgrade Node.js from 22 to 24 (Active LTS)
- Upgrade `actions/checkout` from v4 to v6
- Upgrade `actions/setup-node` from v4 to v6
- Upgrade `GHR_VER` from v0.17.0 to v0.18.0
- Remove version tag from plugin tarball filenames:
  - `plugin-app-demo-$TAG.tar.xz` → `plugin-app-demo.tar.xz`
  - `plugin-lora-ifroglab-$TAG.tar.xz` → `plugin-lora-ifroglab.tar.xz`
  (version is already available in the `VERSION` asset; fixed filenames allow scripts to download the latest release without knowing the version in advance)

### `app-demo/package.json`
- Bump version from 0.1.0 to 0.1.1
- `react` + `react-dom`: ^19.0.0 → ^19.2.4
- `@mui/material`: ^7.3.8 → ^7.3.9
- `@vitejs/plugin-react`: ^4.3.4 → ^6.0.1 (major)
- `vite`: ^6.2.0 → ^8.0.1 (major)
- Skip: `echarts` ^5.6.0 → 6.0.0 (major — defer to separate change)
- No change: `@emotion/react` ^11.14.0, `@emotion/styled` ^11.14.1 (already latest)

### `lora-ifroglab/package.json`
- Bump version from 0.1.0 to 0.1.1
- `quasar`: ^2.17.4 → ^2.18.7
- `vue`: ^3.5.13 → ^3.5.30
- `@vitejs/plugin-vue`: ^5.2.1 → ^6.0.5 (major)
- `vite`: ^6.2.0 → ^8.0.1 (major)

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

_(none — CI and dependency updates with no spec-level behavior impact)_

## Impact

- **CI workflow**: `.github/workflows/release.yaml`
- **`app-demo/package.json`**: version bump and dependency updates
- **`lora-ifroglab/package.json`**: version bump and dependency updates
- **Risk**: Low for patch/minor bumps. Vite 8 and plugin majors require build verification. `echarts` 6.x deferred.
