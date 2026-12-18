import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from '@/locales/es/translation.json'
import en from '@/locales/en/translation.json'

export const LANGUAGE_STORAGE_KEY = 'relatos-de-papel-language'
const storedLanguage = typeof window === 'undefined'
  ? null
  : window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
const initialLanguage = ['es', 'en'].includes(storedLanguage) ? storedLanguage : 'es'

void i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: 'es',
  supportedLngs: ['es', 'en'],
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
