## Context

The project CI uses GitHub Actions with Node.js 22 (now Maintenance LTS) and an outdated `ghr` version. Both plugin `package.json` files have several dependencies with newer versions available. The release tarball filenames include the version tag (`plugin-app-demo-v0.1.0.tar.xz`), requiring callers to know the version in advance to construct a download URL.

## Goals / Non-Goals

**Goals:**
- Upgrade Node.js runtime to 24 (Active LTS) in the release CI job
- Upgrade `actions/checkout` and `actions/setup-node` to their latest major versions
- Upgrade `ghr` to v0.18.0
- Remove version from release tarball filenames so scripts can use fixed download URLs
- Upgrade all npm dependencies to latest stable (excluding risky majors)
- Bump plugin versions to 0.1.1

**Non-Goals:**
- Adding new CI jobs or changing workflow structure
- Upgrading `echarts` to v6 (major API changes — defer to a separate change)
- Changing the SBOM filenames (already version-free)

## Decisions

### 1. Node.js 24 as target
Node.js 22 entered Maintenance LTS. Node.js 24 is now Active LTS and the recommended version for production use. Vite 8 also requires Node.js 20+ (satisfied by Node 24).

### 2. Fixed release tarball filenames
**Decision**: Remove `$TAG` from plugin tarball names.

**Rationale**: GitHub's latest release API always points to the most recent release. With fixed filenames (`plugin-app-demo.tar.xz`, `plugin-lora-ifroglab.tar.xz`), a script can download from the latest release without knowing the version in advance. The version is already available as a separate `VERSION` asset.

### 3. Vite major bump (6 → 8) included
Vite 8 is the current stable release. Both plugins have simple builds (single entry, ES module output) with no complex Vite configuration, making the major upgrade low-risk. The major bump to `@vitejs/plugin-react` (4 → 6) and `@vitejs/plugin-vue` (5 → 6) are included alongside Vite 8 as they are designed to be compatible.

### 4. echarts deferred
`echarts` 5 → 6 is a major version with breaking API changes that may require code changes in `Dashboard.jsx`. This is deferred to a dedicated change to avoid scope creep.

## Risks / Trade-offs

- **Vite 8 major bump** → May have breaking changes in build config or plugin APIs. Mitigation: verify both plugin builds succeed after upgrade.
- **`@vitejs/plugin-react` 4 → 6 and `@vitejs/plugin-vue` 5 → 6** → Designed to be compatible with Vite 8; upgrade together.
- **Fixed tarball filenames** → If someone scripted against versioned filenames, their script will break. Acceptable: this is a new repo with no published releases yet.

## Migration Plan

1. Update `release.yaml` (Node version, action versions, GHR version, tarball names)
2. Update `app-demo/package.json` and `lora-ifroglab/package.json` (versions + deps)
3. Run `npm install` in each plugin directory to update `package-lock.json`
4. Verify `npm run build` succeeds in both plugins
5. Tag `v0.1.1` to trigger release workflow; verify fixed tarball names appear in the release
