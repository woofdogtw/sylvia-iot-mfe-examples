# release-artifacts Specification

## Purpose

Defines the files that each plugin release publishes besides the plugin files, so that deployments and security tools can rely on their names, formats and contents.

## Requirements

### Requirement: Software bill of materials

Each GitHub release SHALL publish, for each plugin, `sbom-<plugin>.tar.xz`, which contains the software bill of materials of that plugin in CycloneDX and SPDX formats.

#### Scenario: SBOM files and formats
- **WHEN** a release is published
- **THEN** `sbom-app-demo.tar.xz` SHALL contain `sbom-app-demo/app-demo-cyclonedx.json` (CycloneDX JSON) and `sbom-app-demo/app-demo-spdx.json` (SPDX 2.3 JSON)
- **AND** `sbom-lora-ifroglab.tar.xz` SHALL contain `sbom-lora-ifroglab/lora-ifroglab-cyclonedx.json` and `sbom-lora-ifroglab/lora-ifroglab-spdx.json` in the same formats
- **AND** `SHA256SUMS` SHALL include both archives

#### Scenario: SBOM contents
- **WHEN** a plugin's CycloneDX SBOM is read
- **THEN** its root component SHALL be the plugin package (`mfe-<plugin>`) at the release version
- **AND** it SHALL list every non-development npm package of the plugin, with its version and purl
- **AND** it SHALL NOT list development-only packages (build tools, or `vue` and `quasar` that the shell provides) or files that are not packages
- **AND** it SHALL record the dependencies between the packages
- **AND** each package from the npm registry SHALL have its download location and checksum

#### Scenario: Valid SPDX document
- **WHEN** a plugin's SPDX SBOM is read
- **THEN** it SHALL be valid against the SPDX 2.3 JSON schema
- **AND** its name SHALL be `mfe-<plugin>-<version>`, and it SHALL describe the `mfe-<plugin>` package
- **AND** it SHALL list the same packages as the CycloneDX SBOM, with scoped names such as `@mui/material`
- **AND** each package from the npm registry SHALL keep its download location, checksum and declared license
- **AND** it SHALL record the dependencies between the packages
