## Context

The shell 0.1.6 added a daily audit of its latest release (`npm audit --omit=dev` plus trivy on its Docker image) and replaced Syft with `@cyclonedx/cyclonedx-npm` and its own CycloneDX-to-SPDX converter. This repository releases two plugins, each with its own `package.json` and lock file, built with Vite into one ES module:

- app-demo (React) bundles react, react-dom, MUI, Emotion and echarts into `plugin.js`.
- lora-ifroglab (Vue) has no runtime dependencies: `vue` and `quasar` are externals provided by the shell's import map, and are devDependencies here only for the build.

## Goals / Non-Goals

**Goals:**
- A daily audit of the latest release that fails on advisories
- A release SBOM that lists exactly the npm packages that ship, in CycloneDX and SPDX
- Latest minor/patch dependency versions; bump both plugins to 0.1.3

**Non-Goals:**
- Any change to plugin source or behavior
- Auditing development dependencies (not shipped; same rule as the shell)

## Decisions

### 1. Audit the lock files of the latest release
The release assets are JavaScript files with the runtime dependencies bundled in, so there is no image or `node_modules` to scan. `npm audit --omit=dev --package-lock-only` on each plugin's lock file at the release tag checks the bundled packages. For lora-ifroglab this currently checks nothing, but it catches runtime dependencies added later. vue and quasar are audited by the shell's own daily audit. The audit runs at 00:20 UTC, after the shell's (00:10), and the steps only warn on pull requests, like the shell's.

### 2. Same SBOM tools as the shell
`cyclonedx-npm --omit dev` reads `npm ls`, so it lists only installed non-dev packages with their dependency graph. It is a devDependency, so the lock file pins it. The SPDX file is converted with the shell's `cdx2spdx.py` (Python standard library only), because `syft convert` drops download locations and checksums, `cyclonedx-cli convert` writes invalid SPDX, and `npm sbom` gives different data. The script is copied rather than downloaded from the shell repository, so a release does not depend on another repository's main branch. The SPDX document name is the package name (`mfe-app-demo`, `mfe-lora-ifroglab`) plus the version.

### 3. Generate the SBOM before the build
`npm ls` reads package checksums (`integrity`) from `node_modules/.package-lock.json`. npm uses that file only when it is newer than everything in `node_modules`. The Vite build creates `node_modules/.vite`, so after the build npm reads each package's own `package.json`, which has no checksum, and the SBOM has no hashes. Tested on app-demo: 84 of 84 components have a hash before the build and 0 after. So each plugin's SBOM is written right after `npm ci`. (The shell's 0.1.6 release generates it after the build and has the same gap.)

### 4. Run cyclonedx-npm from `node_modules/.bin`
`npx cyclonedx-npm` downloads the unscoped npm package `cyclonedx-npm` when the local binary is missing. That package is a placeholder against dependency confusion today, but it is not the CycloneDX tool. Calling `./node_modules/.bin/cyclonedx-npm` fails instead.

### 5. Keep vue/quasar versions in step with the shell
lora-ifroglab builds against the same `vue` (^3.5.48) and `quasar` (^2.37.0) as the shell 0.1.6.

## Risks / Trade-offs

- **lora-ifroglab SBOM lists only the plugin** → This is accurate: its `plugin.js` contains no npm package. The README says vue and quasar come from the shell.
- **Runtime peer packages are not in the plugin's audit** → They are covered by the shell's audit of its release.

## Migration Plan

1. Update both `package.json` files, then `npm install`
2. Add `audit.yaml`, `cdx2spdx.py`, and rework the SBOM steps of `release.yaml`
3. Verify the builds, `npm audit`, and the SBOM steps locally
4. Tag `v0.1.3`, then run the audit workflow manually
