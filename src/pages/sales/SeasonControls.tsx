import { useState } from 'react'
import { Card, ctl, useT } from '../../components/ui'
import { SEASONS } from '../../config/seasons'
export function SeasonControls() {
  const t = useT(); const [mode, setMode] = useState<'season' | 'custom'>('season')
  const field = (l: string, children: JSX.Element) => <label key={l}><span className="mb-1 block text-xs font-bold text-sec">{t(l)}</span>{children}</label>
  const wait = <select disabled title={t('Awaiting data integration')} className={ctl}><option>{t('Awaiting data integration')}</option></select>
  return <Card title="Seasonal Analysis"><div className="flex flex-wrap items-end gap-4">
    <div role="group" className="flex rounded-md border border-strong p-0.5">{(['season', 'custom'] as const).map(m => <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={`rounded px-3 py-2 text-xs font-bold ${mode === m ? 'bg-primary text-onprimary' : 'text-sec'}`}>{t(m === 'season' ? 'Season' : 'Custom period')}</button>)}</div>
    {mode === 'season' ? <>{field('Season', <select className={ctl}>{SEASONS.map(s => <option key={s}>{t(s)}</option>)}</select>)}{field('Year', wait)}{field('Compare with', wait)}</>
      : ['From', 'To'].map(l => field(l, <input type="date" className={ctl} />))}</div></Card>
}
