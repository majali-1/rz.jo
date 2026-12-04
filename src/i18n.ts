import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './locales/ar.json'
// English phrases are the keys (English is the fallback); ar.json holds Arabic. Missing Arabic keys fall back to English.
const saved = (() => { try { return localStorage.getItem('rz-lang') } catch { return null } })()
i18n.use(initReactI18next).init({ resources: { ar: { translation: ar } }, lng: saved === 'ar' ? 'ar' : 'en', fallbackLng: 'en', keySeparator: false, nsSeparator: false, interpolation: { escapeValue: false } })
export default i18n
