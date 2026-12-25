## 1. Version Bump

- [x] 1.1 Update `version` to `0.1.3` in `app-demo/package.json`
- [x] 1.2 Update `version` to `0.1.3` in `lora-ifroglab/package.json`

## 2. `app-demo` Dependencies

- [x] 2.1 Update `@vitejs/plugin-react` from `^6.3.1` to `^6.4.0`
- [x] 2.2 Update `vite` from `^8.4.1` to `^8.4.6`
- [x] 2.3 Add the devDependency `@cyclonedx/cyclonedx-npm` `^7.0.1`
- [x] 2.4 Run `npm update` and `npm install` to update `package-lock.json`

## 3. `lora-ifroglab` Dependencies

- [x] 3.1 Update `quasar` from `^2.36.0` to `^2.37.0`
- [x] 3.2 Update `vue` from `^3.5.47` to `^3.5.48`
- [x] 3.3 Update `@vitejs/plugin-vue` from `^6.1.1` to `^6.1.2`
- [x] 3.4 Update `vite` from `^8.4.1` to `^8.4.6`
- [x] 3.5 Add the devDependency `@cyclonedx/cyclonedx-npm` `^7.0.1`
- [x] 3.6 Run `npm update` and `npm install` to update `package-lock.json`

## 4. CI

- [x] 4.1 Add `.github/workflows/audit.yaml`: daily, manual and pull-request runs; `npm audit --omit=dev --package-lock-only` in each plugin at the latest release tag
- [x] 4.2 Copy `cdx2spdx.py` from the shell to `.github/workflows/files/sbom/`
- [x] 4.3 `release.yaml`: generate each CycloneDX SBOM with `./node_modules/.bin/cyclonedx-npm --omit dev --spec-version 1.6 --output-reproducible` after `npm ci` and before the build
- [x] 4.4 `release.yaml`: convert each SBOM to SPDX with `cdx2spdx.py`, keep the archive and file names, and remove Syft

## 5. Docs

- [x] 5.1 README: correct the release file names, describe the SBOM and the daily audit

## 6. Verification

- [x] 6.1 `npm run build` succeeds in both plugins; `vue` (and `quasar` for lora-ifroglab) stay external
- [x] 6.2 `npm audit` (all dependencies) and `npm audit --omit=dev` report 0 vulnerabilities in both plugins
- [x] 6.3 The SBOM steps, run twice locally, produce the same files
- [x] 6.4 The SBOMs meet the `release-artifacts` spec: package sets, no dev-only packages, checksums, licenses, dependencies, and SPDX 2.3 schema validation
- [ ] 6.5 Check the app-demo and lora-ifroglab tabs in the shell 0.1.6
