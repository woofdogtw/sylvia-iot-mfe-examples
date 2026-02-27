## ADDED Requirements

### Requirement: Display uplink data table
The system SHALL display a table of the 100 most recent uplink records retrieved from
GET `/app-demo/api/v1/data/uldata`. Records SHALL be displayed sorted by `time` descending
(most recent first). The table SHALL show the following columns:

| Column        | Source field    | Notes                          |
|---------------|-----------------|--------------------------------|
| Time          | `time`          | Convert to local time; display as `YYYY/MM/DD hh:mm:ss` |
| Network Code  | `networkCode`   |                                |
| Network Addr  | `networkAddr`   |                                |
| Data          | `data`          | Toggleable hex / text          |
| RSSI          | `rssi`          | Display `—` if absent          |

#### Scenario: Successful load
- **WHEN** the UL Data tab is displayed
- **THEN** the system calls GET `/app-demo/api/v1/data/uldata`
- **THEN** up to 100 records are rendered in the table sorted by `time` descending

#### Scenario: Empty result
- **WHEN** the GET /uldata response returns an empty `data` array
- **THEN** the table body is empty and a "No data" message is shown

#### Scenario: API error
- **WHEN** the GET /uldata call fails with a non-401 HTTP error
- **THEN** an inline error message is displayed and the table retains any previously loaded rows

### Requirement: Refresh uplink data
The system SHALL provide a Refresh button that re-fetches the uplink data on demand.
The button SHALL be disabled while the request is in flight.

#### Scenario: Refresh updates table
- **WHEN** the user clicks Refresh
- **THEN** the system calls GET /uldata again and replaces the table contents with the new result

#### Scenario: Refresh button disabled during load
- **WHEN** a fetch is in progress
- **THEN** the Refresh button is disabled until the response is received

### Requirement: Toggle data field between hex and text
The system SHALL provide a toggle control that switches the display format of the `data`
column between hexadecimal (default) and UTF-8 text. The toggle applies to all rows
simultaneously. Non-printable bytes in text mode SHALL be rendered as a replacement character
(`·` or `?`).

#### Scenario: Default display is hex
- **WHEN** the UL Data tab is first shown
- **THEN** the Data column displays the raw hex string from the API

#### Scenario: Toggle to text
- **WHEN** the user switches the toggle to "Text"
- **THEN** the Data column re-renders each row's `data` field decoded as UTF-8 text

#### Scenario: Toggle back to hex
- **WHEN** the user switches the toggle back to "Hex"
- **THEN** the Data column displays the original hex string again
