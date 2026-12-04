import { useState } from 'react'
import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { Languages, LogOut, Moon, Sun } from 'lucide-react'
import { ACCESS, PageId, ROLES, ROLE_LABEL, Role } from '../config/roles'
import { usePrefs } from '../contexts/prefs'
import { Btn, Logo, Overlay, ctl, useT } from './ui'

export function Switchers() {
  const { lang, setLang, theme, setTheme } = usePrefs(); const t = useT()
  return <><button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label={t('Switch language')} className="inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-bold hover:bg-[rgba(128,145,168,0.25)]"><Languages size={20} />{lang === 'en' ? 'AR' : 'EN'}</button>
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={t('Switch theme')} className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-[rgba(128,145,168,0.25)]">{theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}</button></>
}
export const Guard = ({ id, children }: { id: PageId; children: JSX.Element }) => { const { role } = usePrefs(); return ACCESS[id].includes(role) ? children : <Navigate to="/403" replace /> }

export function AppLayout() {
  const { role, setRole, signedIn, setSignedIn } = usePrefs(); const t = useT(); const nav = useNavigate(); const [out, setOut] = useState(false)
  if (!signedIn) return <Navigate to="/login" replace />
  return <div className="min-h-screen">
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b-[3px] border-brand bg-navy px-4 text-white">
      <Link to="/" aria-label="RZ Jordan" className="flex items-center gap-3"><Logo /><span className="hidden font-bold sm:inline">{t('Sales Intelligence')}</span></Link>
      <div className="ms-auto flex items-center gap-2">
        <select aria-label={t('Development preview: not authentication')} title={t('Development preview: not authentication')} value={role} onChange={e => { setRole(e.target.value as Role); nav('/') }} className={ctl}>{ROLES.map(r => <option key={r} value={r}>{t(ROLE_LABEL[r])}</option>)}</select>
        <Switchers /><button aria-label={t('Logout')} className="flex h-10 w-10 items-center justify-center" onClick={() => setOut(true)}><LogOut size={20} className="rtl:-scale-x-100" /></button></div></header>
    <main className="mx-auto max-w-[1440px] p-4 lg:p-6"><Outlet /></main>
    <Overlay open={out} onClose={() => setOut(false)} title="Logout" footer={<><Btn onClick={() => setOut(false)}>Cancel</Btn><Btn v="primary" onClick={() => { setSignedIn(false); setOut(false); nav('/login') }}>Logout</Btn></>}><p>{t('Are you sure you want to log out?')}</p></Overlay></div>
}
