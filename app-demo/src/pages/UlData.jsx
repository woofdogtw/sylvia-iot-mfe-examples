import { useState, useEffect } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import { useApi } from '../hooks/useApi.js'
import { useLocale } from '../hooks/useLocale.js'
import { formatLocalTime } from '../utils/time.js'
import { hexToText } from '../utils/hex.js'

export default function UlData({ onUldataUpdate }) {
  const t = useLocale()
  const { base, http } = useApi()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showText, setShowText] = useState(false)

  async function fetchData() {
    setLoading(true)
    try {
      const res = await http.get(`${base}/app-demo/api/v1/data/uldata`)
      const list = (res.data?.data ?? []).slice().sort(
        (a, b) => new Date(b.time) - new Date(a.time)
      )
      setRows(list)
      if (onUldataUpdate) onUldataUpdate(list)
      setError(null)
    } catch (err) {
      if (err?.response?.status !== 401) setError(t('error.fetchUl'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
        <Button variant="outlined" size="small" onClick={fetchData} disabled={loading}>
          {loading ? t('common.loading') : t('common.refresh')}
        </Button>
        <FormControlLabel
          control={<Checkbox size="small" checked={showText} onChange={(e) => setShowText(e.target.checked)} />}
          label={t('common.showAsText')}
        />
      </Box>
      {error && <Alert severity="error" sx={{ mb: 1 }}>{error}</Alert>}
      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>{t('col.time')}</TableCell>
              <TableCell>{t('col.networkCode')}</TableCell>
              <TableCell>{t('col.networkAddr')}</TableCell>
              <TableCell>{t('col.data')}</TableCell>
              <TableCell>{t('col.rssi')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ color: 'text.secondary' }}>{t('common.noData')}</TableCell>
              </TableRow>
            ) : rows.map((r, i) => (
              <TableRow key={i} hover>
                <TableCell>{formatLocalTime(r.time)}</TableCell>
                <TableCell>{r.networkCode}</TableCell>
                <TableCell>{r.networkAddr}</TableCell>
                <TableCell sx={{ fontFamily: 'monospace' }}>
                  {showText ? hexToText(r.data) : r.data}
                </TableCell>
                <TableCell>{r.rssi ?? '—'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}
