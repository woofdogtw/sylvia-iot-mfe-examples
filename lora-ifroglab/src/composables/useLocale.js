import { ref, computed, onMounted, onUnmounted } from 'vue'
import enUS from '../i18n/en-US.js'
import zhTW from '../i18n/zh-TW.js'

const messages = { 'en-US': enUS, 'zh-TW': zhTW }

function getLocale() {
  return localStorage.getItem('locale') || 'en-US'
}

/**
 * Returns a reactive t() translation function.
 * Reads the initial locale from localStorage and updates on sylvia-locale-change events.
 */
export function useLocale() {
  const locale = ref(getLocale())
  const msgs = computed(() => messages[locale.value] ?? messages['en-US'])

  function onLocaleChange(e) {
    locale.value = e.detail.locale
  }

  onMounted(() => {
    window.addEventListener('sylvia-locale-change', onLocaleChange)
  })

  onUnmounted(() => {
    window.removeEventListener('sylvia-locale-change', onLocaleChange)
  })

  function t(key) {
    return key.split('.').reduce((obj, k) => obj?.[k], msgs.value) ?? key
  }

  return { t }
}
