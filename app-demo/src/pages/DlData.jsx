import { useState, useEffect } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import { useApi } from '../hooks/useApi.js'
import { useLocale } from '../hooks/useLocale.js'
import { formatLocalTime } from '../utils/time.js'
import { hexToText, textToHex } from '../utils/hex.js'

export default function DlData({ latestUldata }) {
  const t = useLocale()
  const { base, http } = useApi()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showText, setShowText] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ networkCode: '', networkAddr: '', format: 'hex', payload: '' })
  const [sendError, setSendError] = useState(null)
  const [sending, setSending] = useState(false)

  function statusLabel(status) {
    if (status === 0) return t('status.success')
    if (status < 0) return t('status.processing')
    return t('status.error')
  }

  async function fetchData() {
    setLoading(true)
    try {
      const res = await http.get(`${base}/app-demo/api/v1/data/dldata`)
      const list = (res.data?.data ?? []).slice().sort(
        (a, b) => new Date(b.time) - new Date(a.time)
      )
      setRows(list)
      setError(null)
    } catch (err) {
      if (err?.response?.status !== 401) setError(t('error.fetchDl'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function openDialog() {
    const defaults = latestUldata?.[0]
    setForm({
      networkCode: defaults?.networkCode ?? '',
      networkAddr: defaults?.networkAddr ?? '',
      format: 'hex',
      payload: '',
    })
    setSendError(null)
    setDialogOpen(true)
  }

  async function handleSubmit() {
    const dataHex = form.format === 'text' ? textToHex(form.payload) : form.payload
    setSending(true)
    setSendError(null)
    try {
      await http.post(`${base}/app-demo/api/v1/data/dldata`, {
        data: { networkCode: form.networkCode, networkAddr: form.networkAddr, payload: dataHex },
      })
      setDialogOpen(false)
      fetchData()
    } catch (err) {
      if (err?.response?.status !== 401) setSendError(t('error.sendFailed') + ': ' + (err?.response?.data?.message ?? err.message))
    } finally {
      setSending(false)
    }
  }

  const submitDisabled = !form.networkCode || !form.networkAddr || !form.payload || sending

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
        <Button variant="contained" size="small" onClick={openDialog} sx={{ ml: 'auto' }}>{t('common.send')}</Button>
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
              <TableCell>{t('col.status')}</TableCell>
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
                <TableCell>{statusLabel(r.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t('dialog.sendTitle')}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField
            label={t('dialog.networkCode')} size="small" fullWidth
            value={form.networkCode}
            onChange={(e) => setForm({ ...form, networkCode: e.target.value })}
          />
          <TextField
            label={t('dialog.networkAddr')} size="small" fullWidth
            value={form.networkAddr}
            onChange={(e) => setForm({ ...form, networkAddr: e.target.value })}
          />
          <TextField
            select label={t('dialog.format')} size="small" fullWidth
            value={form.format}
            onChange={(e) => setForm({ ...form, format: e.target.value })}
          >
            <MenuItem value="hex">{t('format.hex')}</MenuItem>
            <MenuItem value="text">{t('format.text')}</MenuItem>
          </TextField>
          <TextField
            label={t('dialog.payload')} size="small" fullWidth
            value={form.payload}
            onChange={(e) => setForm({ ...form, payload: e.target.value })}
          />
          {sendError && <Alert severity="error">{sendError}</Alert>}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>{t('common.cancel')}</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitDisabled}>
            {sending ? t('common.sending') : t('common.submit')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
