import { useState, useEffect, useRef } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import { useApi } from '../hooks/useApi.js'
import { useLocale } from '../hooks/useLocale.js'
import Gauge from '../components/Gauge.jsx'

// Gauge color interval configs: [[percentage, color], ...]
const TEMP_COLORS = [[0.425, '#5470c6'], [0.70, '#91cc75'], [1.0, '#ee6666']]
const HUMI_COLORS = [[0.25, '#5470c6'], [0.625, '#91cc75'], [1.0, '#ee6666']]
const PRES_COLORS = [[0.374, '#5470c6'], [0.701, '#91cc75'], [1.0, '#ee6666']]
const RSSI_COLORS = [[0.425, '#5470c6'], [0.70, '#91cc75'], [1.0, '#ee6666']]

function decodePayload(hex) {
  if (!hex || hex.length !== 14) return null
  const bytes = []
  for (let i = 0; i < 14; i += 2) {
    bytes.push(parseInt(hex.slice(i, i + 2), 16))
  }
  const tempRaw = (bytes[0] << 8) | bytes[1]
  const humiRaw = (bytes[2] << 8) | bytes[3]
  const presRaw = (bytes[4] << 16) | (bytes[5] << 8) | bytes[6]
  return {
    temperature: Math.round(((175 * tempRaw) / 65536 - 45) * 10) / 10,
    humidity:    Math.round(((100 * humiRaw) / 65536) * 10) / 10,
    pressure:    Math.round((presRaw / 4096) * 10) / 10,
  }
}

export default function Dashboard({ onUldataUpdate }) {
  const t = useLocale()
  const { base, http } = useApi()
  const [gauges, setGauges] = useState({ temperature: 0, humidity: 20, pressure: 870, rssi: -160 })
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await http.get(`${base}/app-demo/api/v1/data/uldata`)
        const list = (res.data?.data ?? []).sort((a, b) => new Date(b.time) - new Date(a.time))
        if (onUldataUpdate) onUldataUpdate(list)
        if (list.length === 0) {
          setGauges({ temperature: 0, humidity: 20, pressure: 870, rssi: -160 })
          return
        }
        const record = list[0]
        const decoded = decodePayload(record.data)
        setGauges({
          temperature: decoded ? decoded.temperature : 0,
          humidity:    decoded ? decoded.humidity    : 20,
          pressure:    decoded ? decoded.pressure    : 870,
          rssi:        record.rssi ?? -160,
        })
        setError(null)
      } catch (err) {
        if (err?.response?.status !== 401) {
          setError(t('error.fetchDashboard'))
        }
      }
    }

    fetchData()
    intervalRef.current = setInterval(fetchData, 1000)
    return () => {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box sx={{ p: 2 }}>
      {error && <Alert severity="error" sx={{ mb: 1.5 }}>{error}</Alert>}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Gauge title={t('gauge.temperature')} value={gauges.temperature} min={0}    max={40}   colorIntervals={TEMP_COLORS} unit="°C"  />
        <Gauge title={t('gauge.humidity')}    value={gauges.humidity}    min={20}   max={100}  colorIntervals={HUMI_COLORS} unit="%"   />
        <Gauge title={t('gauge.pressure')}    value={gauges.pressure}    min={870}  max={1084} colorIntervals={PRES_COLORS} unit="hPa" />
        <Gauge title={t('gauge.rssi')}        value={gauges.rssi}        min={-160} max={0}    colorIntervals={RSSI_COLORS} unit="dBm" />
      </Box>
    </Box>
  )
}
