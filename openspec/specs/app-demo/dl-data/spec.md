## ADDED Requirements

### Requirement: Display downlink data table
The system SHALL display a table of the 100 most recent downlink records retrieved from
GET `/app-demo/api/v1/data/dldata`. Records SHALL be displayed sorted by `time` descending
(most recent first). The table SHALL show the following columns:

| Column        | Source field    | Notes                                                     |
|---------------|-----------------|-----------------------------------------------------------|
| Time          | `time`          | Convert to local time; display as `YYYY/MM/DD hh:mm:ss`  |
| Network Code  | `networkCode`   |                                                           |
| Network Addr  | `networkAddr`   |                                                           |
| Data          | `data`          | Toggleable hex / text                                     |
| Status        | `status`        | 0 = Success, negative = Processing, positive = Error      |

#### Scenario: Successful load
- **WHEN** the DL Data tab is displayed
- **THEN** the system calls GET `/app-demo/api/v1/data/dldata`
- **THEN** up to 100 records are rendered in the table sorted by `time` descending

#### Scenario: Empty result
- **WHEN** the GET /dldata response returns an empty `data` array
- **THEN** the table body is empty and a "No data" message is shown

#### Scenario: API error
- **WHEN** the GET /dldata call fails with a non-401 HTTP error
- **THEN** an inline error message is displayed and the table retains any previously loaded rows

#### Scenario: Status display
- **WHEN** a record has `status = 0`
- **THEN** the Status column displays "Success"
- **WHEN** a record has `status < 0`
- **THEN** the Status column displays "Processing"
- **WHEN** a record has `status > 0`
- **THEN** the Status column displays "Error"

### Requirement: Refresh downlink data
The system SHALL provide a Refresh button that re-fetches the downlink data on demand.
The button SHALL be disabled while the request is in flight.

#### Scenario: Refresh updates table
- **WHEN** the user clicks Refresh
- **THEN** the system calls GET /dldata again and replaces the table contents with the new result

#### Scenario: Refresh button disabled during load
- **WHEN** a fetch is in progress
- **THEN** the Refresh button is disabled until the response is received

### Requirement: Toggle data field between hex and text
The system SHALL provide a toggle control that switches the display format of the `data`
column between hexadecimal (default) and UTF-8 text. The toggle applies to all rows
simultaneously. Non-printable bytes in text mode SHALL be rendered as a replacement character
(`·` or `?`).

#### Scenario: Default display is hex
- **WHEN** the DL Data tab is first shown
- **THEN** the Data column displays the raw hex string from the API

#### Scenario: Toggle to text
- **WHEN** the user switches the toggle to "Text"
- **THEN** the Data column re-renders each row's `data` field decoded as UTF-8 text

### Requirement: Open send dialog
The system SHALL provide a "Send" button in the top-right area of the DL Data tab.
Clicking it SHALL open a modal dialog for composing a downlink payload. The dialog SHALL
pre-populate `networkCode` and `networkAddr` from the most recently loaded GET /uldata result
(`data[0]`), or leave them empty if no uplink data has been loaded.

#### Scenario: Send button opens dialog
- **WHEN** the user clicks the Send button
- **THEN** a modal dialog appears with four input fields: Network Code, Network Addr,
  Format (hex/text selector), and Payload

#### Scenario: Pre-populated defaults from latest uldata
- **WHEN** the dialog opens and at least one UL Data record has been fetched since the page loaded
- **THEN** Network Code is pre-filled with `data[0].networkCode` from the latest GET /uldata result
- **THEN** Network Addr is pre-filled with `data[0].networkAddr` from the latest GET /uldata result

#### Scenario: No uldata available
- **WHEN** the dialog opens and no UL Data has been fetched
- **THEN** Network Code and Network Addr inputs are empty

### Requirement: Send downlink payload
The system SHALL send a downlink payload by calling
POST `/app-demo/api/v1/data/dldata` when the user clicks Submit in the send dialog.

Request body:
```json
{
  "data": {
    "networkCode": "<string>",
    "networkAddr": "<string>",
    "payload": "<hex string>"
  }
}
```

If the format selector is set to "Text", the payload input SHALL be encoded to UTF-8 bytes and
then converted to a hex string before sending. If the format is "Hex", the payload input is sent
as-is. All four fields (Network Code, Network Addr, Format, Payload) are required; the Submit
button SHALL be disabled when any required field is empty.

#### Scenario: Successful send
- **WHEN** all fields are filled and the user clicks Submit
- **THEN** the system calls POST /dldata with the composed body
- **THEN** on HTTP 204, the dialog closes and the table is refreshed

#### Scenario: Send failure
- **WHEN** the POST /dldata call fails with a non-401 HTTP error
- **THEN** an inline error message is shown inside the dialog and the dialog remains open

#### Scenario: Submit disabled when fields empty
- **WHEN** any of Network Code, Network Addr, or Payload is empty
- **THEN** the Submit button is disabled

#### Scenario: Text payload encoding
- **WHEN** the format selector is "Text" and the payload is `"hello"`
- **THEN** the POST body contains `"payload": "68656c6c6f"`

#### Scenario: Cancel dialog
- **WHEN** the user dismisses the dialog without submitting
- **THEN** no API call is made and the dialog closes
