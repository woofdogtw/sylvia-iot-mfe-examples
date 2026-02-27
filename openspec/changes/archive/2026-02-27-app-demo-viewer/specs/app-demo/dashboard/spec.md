## ADDED Requirements

### Requirement: Auto-refresh latest uplink record every second
The page SHALL fetch the most recent uplink record by calling GET /uldata immediately on mount,
then repeat automatically every 1000 ms. The response array SHALL be sorted by `time` descending
before use; the first element after sorting (`data[0]`) represents the latest record and is the
only one used for the dashboard. If the response array is empty, the four gauges SHALL display a
default/zero state.

The timer SHALL be created with `setInterval` and stored in a ref. It SHALL be cleared with
`clearInterval` in the component cleanup (React `useEffect` return function). No new timer SHALL
be started while a previous interval for the same component instance is still active. This
ensures exactly one active timer per mounted Dashboard instance with no leaks on unmount.

#### Scenario: Initial fetch on mount
- **WHEN** the Dashboard tab is displayed
- **THEN** the system immediately calls GET `/app-demo/api/v1/data/uldata`
- **THEN** the first record (`data[0].data`) is decoded and the three gauges are updated

#### Scenario: Periodic fetch
- **WHEN** the Dashboard tab has been mounted for 1 second
- **THEN** the system automatically calls GET /uldata again without user interaction
- **THEN** the gauges are updated with the new result

#### Scenario: Timer cleared on unmount
- **WHEN** the user navigates away from the Dashboard tab
- **THEN** the interval is cleared and no further GET /uldata calls are made

#### Scenario: No duplicate timers
- **WHEN** the component re-renders due to state updates
- **THEN** no additional intervals are created; exactly one interval remains active

#### Scenario: Empty response
- **WHEN** the GET /uldata response returns an empty `data` array
- **THEN** all three gauges display their minimum value

#### Scenario: API error
- **WHEN** the GET /uldata call fails with a non-401 HTTP error
- **THEN** an inline error message is displayed and the gauges retain their previous values

### Requirement: Decode 7-byte sensor payload
The system SHALL decode the `data` field of the uplink record. The `data` field is a
14-character hexadecimal string representing 7 bytes in big-endian order.

Decoding formulas (all values unsigned, big-endian):

| Field       | Bytes  | Raw extraction                                | Formula                          | Unit |
|-------------|--------|-----------------------------------------------|----------------------------------|------|
| Temperature | [1:0]  | `raw = (hex[0..1] << 8) \| hex[2..3]`         | `(175 × raw) / 65536 − 45`       | °C   |
| Humidity    | [3:2]  | `raw = (hex[4..5] << 8) \| hex[6..7]`         | `(100 × raw) / 65536`            | %    |
| Pressure    | [6:4]  | `raw = (hex[8..9] << 16) \| (hex[10..11] << 8) \| hex[12..13]` | `raw / 4096` | hPa |

Decoded values SHALL be rounded to one decimal place before display.

#### Scenario: Valid payload decode
- **WHEN** `data` is `"00000000000000"` (all zeros)
- **THEN** Temperature = −45.0 °C, Humidity = 0.0 %, Pressure = 0.0 hPa

#### Scenario: Full-scale payload decode
- **WHEN** `data` is `"ffffffffffff"` (all 0xFF, padded to 14 chars: `"ffffffffffff"` → actually `"ffffffffffffff"` is 14 chars, i.e. bytes FF FF FF FF FF FF FF)
- **THEN** Temperature ≈ 130.0 °C, Humidity ≈ 100.0 %, Pressure ≈ 4096.0 hPa

#### Scenario: Invalid or missing payload
- **WHEN** `data[0].data` is absent, null, or not a 14-character hex string
- **THEN** all gauges display their minimum value and no decode error is thrown

### Requirement: Display four sensor gauges
The system SHALL render four ECharts gauge charts: Temperature, Humidity, Pressure, and RSSI.
Temperature, Humidity, and Pressure are decoded from `data[0].data` (the 7-byte payload).
RSSI is read directly from `data[0].rssi` (a separate field in the uldata record, unit: dBm).
Each gauge SHALL use the color intervals and value ranges specified below.

**Temperature gauge**
- Min: 0 °C, Max: 40 °C
- Color intervals (percentage of range):
  - Blue: 0 % – 42.5 % → 0 °C – 17 °C
  - Green: 42.5 % – 70 % → 17 °C – 28 °C
  - Red: 70 % – 100 % → 28 °C – 40 °C
- Unit label: °C

**Humidity gauge**
- Min: 20 %, Max: 100 %
- Color intervals:
  - Blue: 0 % – 25 % → 20 % – 40 %
  - Green: 25 % – 62.5 % → 40 % – 75 %
  - Red: 62.5 % – 100 % → 75 % – 100 %
- Unit label: %

**Pressure gauge**
- Min: 870 hPa, Max: 1084 hPa
- Color intervals:
  - Blue: 0 % – 37.4 % → 870 hPa – 950 hPa
  - Green: 37.4 % – 70.1 % → 950 hPa – 1020 hPa
  - Red: 70.1 % – 100 % → 1020 hPa – 1084 hPa
- Unit label: hPa

**RSSI gauge**
- Source: `data[0].rssi` (not from payload bytes); the field is optional
- Min: −160 dBm, Max: 0 dBm
- Color intervals (stronger signal = higher value = toward red):
  - Blue: 0 % – 42.5 % → −160 dBm – −92 dBm (weak signal)
  - Green: 42.5 % – 70 % → −92 dBm – −48 dBm (medium signal)
  - Red: 70 % – 100 % → −48 dBm – 0 dBm (strong signal)
- Unit label: dBm
- If `data[0].rssi` is absent or null, the gauge SHALL display the minimum value (−160)

#### Scenario: RSSI gauge reflects signal strength
- **WHEN** `data[0].rssi` is `−70`
- **THEN** the RSSI gauge needle points to −70, which falls in the Green interval

#### Scenario: RSSI absent
- **WHEN** `data[0].rssi` is not present in the response
- **THEN** the RSSI gauge displays −160 (minimum)

#### Scenario: Gauge reflects decoded value
- **WHEN** Temperature decodes to 22.5 °C
- **THEN** the Temperature gauge needle points to 22.5, which falls in the Green interval

#### Scenario: Gauge clamps out-of-range values
- **WHEN** a decoded value exceeds the gauge maximum
- **THEN** the needle is clamped to the maximum; no JavaScript error is thrown
