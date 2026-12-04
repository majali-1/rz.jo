import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import i18n from '../i18n'
import type { Role } from '../config/roles'
type Lang = 'en' | 'ar'; type Theme = 'light' | 'dark'
const get = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const put = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } }
interface Ctx { lang: Lang; theme: Theme; role: Role; signedIn: boolean; setSignedIn: (b: boolean) => void; setLang: (l: Lang) => void; setTheme: (t: Theme) => void; setRole: (r: Role) => void }
const C = createContext<Ctx | null>(null)
export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(get('rz-lang') === 'ar' ? 'ar' : 'en')
  const [theme, setTheme] = useState<Theme>(get('rz-theme') === 'dark' ? 'dark' : 'light')
  const [role, setRole] = useState<Role>('admin'); const [signedIn, setSignedIn] = useState(false)
  useEffect(() => { const d = document.documentElement; d.lang = lang; d.dir = lang === 'ar' ? 'rtl' : 'ltr'; i18n.changeLanguage(lang); put('rz-lang', lang) }, [lang])
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); put('rz-theme', theme) }, [theme])
  return <C.Provider value={{ lang, theme, role, signedIn, setSignedIn, setLang, setTheme, setRole }}>{children}</C.Provider>
}
export const usePrefs = () => { const c = useContext(C); if (!c) throw new Error('PrefsProvider missing'); return c }
