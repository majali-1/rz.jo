import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Btn, Logo, ctl, useT } from '../../components/ui'
import { Switchers } from '../../components/layout'
import { usePrefs } from '../../contexts/prefs'
const toWestern = (s: string) => s.replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
const REQUIRE_OTP = true // false: email + password goes straight in
// UI only: nothing is sent or checked. The backend verifies the password and emails the OTP to the company address.
export function Login() {
  const t = useT(); const nav = useNavigate(); const { setSignedIn } = usePrefs()
  const [step, setStep] = useState<'login' | 'otp'>('login'); const [err, setErr] = useState<string>(); const [show, setShow] = useState(false)
  const done = () => { setSignedIn(true); nav('/') }
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget); setErr(undefined)
    if (step === 'login') { if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') ?? '').trim())) return setErr('Enter a valid email'); if (!String(f.get('password') ?? '')) return setErr('Password is required'); if (!REQUIRE_OTP) return done(); setStep('otp') }
    else { if (!/^\d{6}$/.test(toWestern(String(f.get('code') ?? '').trim()))) return setErr('Enter the 6-digit code'); done() } }
  const field = (id: string, label: string, type: string, mode: 'email' | 'numeric' | undefined, auto: string) => <div><label htmlFor={id} className="mb-1 block text-xs font-bold">{t(label)}</label>
    <div className="relative"><input id={id} name={id} type={id === 'password' && show ? 'text' : type} inputMode={mode} autoComplete={auto} maxLength={id === 'code' ? 6 : undefined} aria-invalid={!!err} className={`${ctl} w-full ${err ? 'border-red' : ''}`} />
      {id === 'password' && <button type="button" aria-label={t(show ? 'Hide password' : 'Show password')} onClick={() => setShow(!show)} className="absolute end-2 top-2">{show ? <EyeOff size={20} /> : <Eye size={20} />}</button>}</div></div>
  return <div className="grid min-h-screen lg:grid-cols-2"><div className="hidden flex-col items-center justify-center gap-6 bg-navy p-12 text-center text-white lg:flex"><Logo className="h-36" /><div className="h-1 w-16 bg-brand" /><h1 className="text-3xl font-bold">{t('RZ Sales Intelligence')}</h1></div>
    <div className="relative flex items-center justify-center p-6"><div className="absolute end-4 top-4 flex"><Switchers /></div>
      <div className="w-full max-w-sm"><div className="mb-6 flex justify-center lg:hidden"><Logo className="h-20" /></div>
        <form key={step} onSubmit={submit} noValidate className="space-y-4 rounded-lg border border-line bg-surface p-6"><h2 className="text-lg font-bold">{t(step === 'login' ? 'Sign in' : 'Verification')}</h2>
          {step === 'otp' && <p className="text-sm text-sec">{t('A verification code was sent to your company email')}</p>}
          {step === 'login' ? <>{field('email', 'Email', 'email', 'email', 'email')}{field('password', 'Password', 'password', undefined, 'current-password')}</> : field('code', 'Verification code', 'text', 'numeric', 'one-time-code')}
          {err && <p role="alert" className="text-xs text-red">{t(err)}</p>}
          <Btn v="primary" type="submit" style={{ width: '100%' }}>{step === 'login' ? 'Log in' : 'Verify and sign in'}</Btn>
          {step === 'login' && <button type="button" disabled title={t('Needs data integration')} className="block w-full text-center text-sm text-muted">{t('Forgot password?')}</button>}
          {step === 'otp' && <div className="flex justify-between"><button type="button" onClick={() => { setStep('login'); setErr(undefined) }} className="text-sm text-link">{t('Change email')}</button><button type="button" disabled title={t('Needs data integration')} className="text-sm text-muted">{t('Resend code')}</button></div>}</form></div></div></div>
}
