## ADDED Requirements

### Requirement: Plugin registers with the shell
The plugin SHALL export a default object with `id: 'mfe-lora-ifroglab'`,
`category: 'networks'`, a route at path `/lora-ifroglab`, and a menu item
with icon `cell_tower` and order `100`.

#### Scenario: Plugin appears in the Networks menu
- **WHEN** the shell loads the plugin
- **THEN** a "LoRa iFrogLab" entry appears in the Networks section of the sidebar menu

#### Scenario: Navigating to the plugin route renders the page
- **WHEN** the user navigates to `#/lora-ifroglab`
- **THEN** the Index page is rendered inside the shell's root layout

---

### Requirement: Tab navigation
The Index page SHALL display three tabs — UL Data, DL Data, and Queue — aligned
to the left. The active tab panel SHALL be animated on switch.

#### Scenario: Default tab on first load
- **WHEN** the user navigates to the plugin for the first time
- **THEN** the UL Data tab is active and its content is visible

#### Scenario: Switching tabs
- **WHEN** the user clicks a different tab
- **THEN** the corresponding panel becomes visible and the previous one is hidden

---

### Requirement: UL Data tab displays uplink messages
The UL Data tab SHALL fetch `GET /lora-ifroglab/api/v1/data/uldata` on mount
and display results in a list sorted by `time` descending.

Each row SHALL show: `time` (local timezone), `networkAddr`, `data`, `rssi`.
The `data` field defaults to hex display. A checkbox toggle allows switching to
UTF-8 text (non-printable bytes rendered as `·`). The toggle applies to all rows simultaneously.

#### Scenario: Data loads on tab mount
- **WHEN** the UL Data tab becomes active for the first time
- **THEN** the list is populated with up to 100 uplink records, newest first

#### Scenario: Refresh button reloads data
- **WHEN** the user clicks the Refresh button
- **THEN** the list is re-fetched and updated with the latest records

#### Scenario: Refresh button disabled during loading
- **WHEN** a fetch is in progress
- **THEN** the Refresh button is disabled until the fetch completes

#### Scenario: Toggle data display between hex and text
- **WHEN** the user checks the "Show as Text" checkbox
- **THEN** the `data` column re-renders all rows as UTF-8 text with `·` for non-printable bytes
- **WHEN** the user unchecks it
- **THEN** the `data` column reverts to raw hex

---

### Requirement: DL Data tab displays downlink messages
The DL Data tab SHALL fetch `GET /lora-ifroglab/api/v1/data/dldata` on mount
and display results in a list sorted by `pub` descending.

Each row SHALL show: `time` (local timezone), `pub` (local timezone),
`sent` (local timezone), `networkAddr`, `data`.
The `data` field defaults to hex display. A checkbox toggle allows switching to
UTF-8 text (non-printable bytes rendered as `·`). The toggle applies to all rows simultaneously.

#### Scenario: Data loads on tab mount
- **WHEN** the DL Data tab becomes active for the first time
- **THEN** the list is populated with up to 100 downlink records, newest pub first

#### Scenario: Refresh button reloads data
- **WHEN** the user clicks the Refresh button
- **THEN** the list is re-fetched and updated

#### Scenario: Refresh button disabled during loading
- **WHEN** a fetch is in progress
- **THEN** the Refresh button is disabled until the fetch completes

#### Scenario: Toggle data display between hex and text
- **WHEN** the user checks the "Show as Text" checkbox
- **THEN** the `data` column re-renders all rows as UTF-8 text with `·` for non-printable bytes
- **WHEN** the user unchecks it
- **THEN** the `data` column reverts to raw hex

---

### Requirement: Queue tab searches queued downlink by node address
The Queue tab SHALL NOT fetch on mount. The user MUST enter a `networkAddr`
into the search input and click Refresh to trigger `GET /lora-ifroglab/api/v1/data/queue/{networkAddr}`.

Results SHALL be displayed sorted by `pub` descending.
Each row SHALL show: `time` (local timezone), `pub` (local timezone), `networkAddr`, `data` (hex).

#### Scenario: No fetch on initial render
- **WHEN** the Queue tab becomes active
- **THEN** the list is empty and no API call is made

#### Scenario: Refresh disabled when search input is empty
- **WHEN** the search input is empty
- **THEN** the Refresh button is disabled

#### Scenario: Fetch triggered by Refresh with a node address
- **WHEN** the user enters a `networkAddr` in the search input and clicks Refresh
- **THEN** queued downlink items for that node are fetched and displayed

#### Scenario: Refresh button disabled during loading
- **WHEN** a fetch is in progress
- **THEN** the Refresh button is disabled until the fetch completes

---

### Requirement: API errors are surfaced to the user
On any non-401 API error, the plugin SHALL display a `q-notify` notification.
The list SHALL retain its previous content.

#### Scenario: Network or server error shows notification
- **WHEN** an API call fails with a 5xx or network error
- **THEN** a q-notify notification appears and the existing list remains visible
