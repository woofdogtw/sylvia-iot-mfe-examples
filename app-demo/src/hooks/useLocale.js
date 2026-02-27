import { useState, useEffect } from 'react'
import messages from '../i18n/index.js'

function getLocale() {
  return localStorage.getItem('locale') ?? 'en-US'
}

function makeT(locale) {
  const dict = messages[locale] ?? messages['en-US']
  return (key) => key.split('.').reduce((obj, k) => obj?.[k], dict) ?? key
}

export function useLocale() {
  const [locale, setLocale] = useState(getLocale)

  useEffect(() => {
    function onLocaleChange(e) {
      setLocale(e.detail.locale)
    }
    window.addEventListener('sylvia-locale-change', onLocaleChange)
    return () => window.removeEventListener('sylvia-locale-change', onLocaleChange)
  }, [])

  return makeT(locale)
}
