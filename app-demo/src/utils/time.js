// Convert an ISO 8601 timestamp to local time formatted as YYYY/MM/DD hh:mm:ss.
export function formatLocalTime(isoString) {
  const d = new Date(isoString)
  if (isNaN(d.getTime())) return isoString
  const pad = (n) => String(n).padStart(2, '0')
  return (
    `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  )
}
