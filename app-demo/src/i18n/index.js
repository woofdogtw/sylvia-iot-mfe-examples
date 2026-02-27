const enUS = {
  tabs: {
    dashboard: 'Dashboard',
    uldata: 'UL Data',
    dldata: 'DL Data',
  },
  common: {
    refresh: 'Refresh',
    loading: 'Loading\u2026',
    showAsText: 'Show as Text',
    noData: 'No data',
    send: 'Send',
    cancel: 'Cancel',
    submit: 'Submit',
    sending: 'Sending\u2026',
  },
  col: {
    time: 'Time',
    networkCode: 'Network Code',
    networkAddr: 'Network Addr',
    data: 'Data',
    rssi: 'RSSI',
    status: 'Status',
  },
  gauge: {
    temperature: 'Temperature',
    humidity: 'Humidity',
    pressure: 'Pressure',
    rssi: 'RSSI',
  },
  status: {
    success: 'Success',
    processing: 'Processing',
    error: 'Error',
  },
  format: {
    hex: 'Hex',
    text: 'Text',
  },
  dialog: {
    sendTitle: 'Send Downlink',
    networkCode: 'Network Code',
    networkAddr: 'Network Addr',
    format: 'Format',
    payload: 'Payload',
  },
  error: {
    fetchUl: 'Failed to fetch UL data',
    fetchDl: 'Failed to fetch DL data',
    fetchDashboard: 'Failed to fetch data',
    sendFailed: 'Send failed',
  },
}

const zhTW = {
  tabs: {
    dashboard: '儀表板',
    uldata: '上行資料',
    dldata: '下行資料',
  },
  common: {
    refresh: '重新整理',
    loading: '載入中\u2026',
    showAsText: '顯示為文字',
    noData: '無資料',
    send: '傳送',
    cancel: '取消',
    submit: '提交',
    sending: '傳送中\u2026',
  },
  col: {
    time: '時間',
    networkCode: '網路代碼',
    networkAddr: '網路地址',
    data: '資料',
    rssi: '訊號強度',
    status: '狀態',
  },
  gauge: {
    temperature: '溫度',
    humidity: '濕度',
    pressure: '氣壓',
    rssi: '訊號強度',
  },
  status: {
    success: '成功',
    processing: '處理中',
    error: '錯誤',
  },
  format: {
    hex: '十六進位',
    text: '文字',
  },
  dialog: {
    sendTitle: '傳送下行資料',
    networkCode: '網路代碼',
    networkAddr: '網路地址',
    format: '格式',
    payload: '資料內容',
  },
  error: {
    fetchUl: '取得上行資料失敗',
    fetchDl: '取得下行資料失敗',
    fetchDashboard: '取得資料失敗',
    sendFailed: '傳送失敗',
  },
}

export default { 'en-US': enUS, 'zh-TW': zhTW }
