import { useState } from 'react'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import { useLocale } from './hooks/useLocale.js'
import Dashboard from './pages/Dashboard.jsx'
import UlData from './pages/UlData.jsx'
import DlData from './pages/DlData.jsx'

const TAB_IDS = ['dashboard', 'uldata', 'dldata']

export default function App() {
  const t = useLocale()
  const [activeTab, setActiveTab] = useState('dashboard')
  // Latest uldata list shared between Dashboard/UlData (source) and DlData (consumer for defaults)
  const [latestUldata, setLatestUldata] = useState([])

  return (
    <Box sx={{ fontFamily: 'sans-serif', minHeight: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}>
          {TAB_IDS.map((id) => (
            <Tab key={id} value={id} label={t(`tabs.${id}`)} />
          ))}
        </Tabs>
      </Box>
      {/* Dashboard mounts/unmounts with tab; its useEffect cleanup clears the interval */}
      {activeTab === 'dashboard' && (
        <Dashboard onUldataUpdate={setLatestUldata} />
      )}
      {activeTab === 'uldata' && (
        <UlData onUldataUpdate={setLatestUldata} />
      )}
      {activeTab === 'dldata' && (
        <DlData latestUldata={latestUldata} />
      )}
    </Box>
  )
}
