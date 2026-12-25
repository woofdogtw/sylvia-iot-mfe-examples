## Why

The shell (sylvia-iot-gui) 0.1.6 adds a daily security audit of its latest release and reworks its release SBOM. These plugins are released the same way and need the same maintenance:

- Nothing checks the plugin releases for new advisories.
- The release SBOM comes from Syft, installed by an unpinned `curl … | sh`. Syft scans the whole plugin folder after `npm ci`, so the SBOM also lists the build tools (vite, rolldown, the Vite plugins) that are not shipped.
- npm has new minor and patch versions of the dependencies.

The plugin source and the shell integration do not change, so this is a patch release.

## What Changes

### New `audit.yaml` (matches the shell's daily audit)
- Every day (and manually, and on pull requests that change the workflow), check out the latest release and run `npm audit --omit=dev --package-lock-only` in each plugin.
- There is no Docker image, so there is no trivy step.
- On pull requests the audit steps only warn.

### `release.yaml`: release SBOM
- CycloneDX 1.6 from `@cyclonedx/cyclonedx-npm --omit dev --output-reproducible`, pinned as a devDependency of each plugin and run from `node_modules/.bin`.
- Each SBOM is generated right after `npm ci`, before the build.
- SPDX 2.3 converted from it by `.github/workflows/files/sbom/cdx2spdx.py`, copied from the shell.
- The archive names (`sbom-app-demo.tar.xz`, `sbom-lora-ifroglab.tar.xz`) and the file names in them do not change.
- Syft is removed.

### `app-demo/package.json`
- Version 0.1.2 → 0.1.3
- `@vitejs/plugin-react`: ^6.3.1 → ^6.4.0
- `vite`: ^8.4.1 → ^8.4.6
- Add `@cyclonedx/cyclonedx-npm` ^7.0.1 (devDependency)
- Runtime dependencies are already at their latest versions; the lock file updates their transitive dependencies.

### `lora-ifroglab/package.json`
- Version 0.1.2 → 0.1.3
- `quasar`: ^2.36.0 → ^2.37.0 and `vue`: ^3.5.47 → ^3.5.48 (same as the shell 0.1.6)
- `@vitejs/plugin-vue`: ^6.1.1 → ^6.1.2
- `vite`: ^8.4.1 → ^8.4.6
- Add `@cyclonedx/cyclonedx-npm` ^7.0.1 (devDependency)

### `README.md`
- The release file names are `plugin-<name>.tar.xz`, not `plugin-<name>-<tag>.tar.xz`.
- Describe the SBOM contents and the daily audit.

## Capabilities

### New Capabilities

- `release-artifacts`: the files that each release publishes, and the contents of the SBOM.

### Modified Capabilities

_(none)_

## Impact

- **Files**: `.github/workflows/audit.yaml` (new), `.github/workflows/release.yaml`, `.github/workflows/files/sbom/cdx2spdx.py` (new), both `package.json` / `package-lock.json`, `README.md`
- **Release assets**: same names. The SBOM of lora-ifroglab lists only the plugin itself, because it bundles no npm package (vue and quasar come from the shell).
- **Risk**: Low. No source change; dependency upgrades are minor or patch versions.
