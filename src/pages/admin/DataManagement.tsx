import { useState } from 'react'
import { Upload } from 'lucide-react'
import { Btn, Card, DataTable, EmptyState, PermissionGuard, useT } from '../../components/ui'
import { usePrefs } from '../../contexts/prefs'
import { fmt } from '../../utils/format'
export function DataManagement() {
  const t = useT(); const { lang } = usePrefs(); const [file, setFile] = useState<File | null>(null)
  return <div className="space-y-4">
    <ol className="grid gap-2 sm:grid-cols-5">{['Select file', 'Map columns', 'Preview', 'Validate', 'Confirm'].map((s, i) => <li key={s} aria-current={i === 0 ? 'step' : undefined} className={`rounded-md border p-3 text-sm font-bold ${i === 0 ? 'border-brand' : 'border-line text-muted'}`}>{fmt(lang, i + 1)}. {t(s)}</li>)}</ol>
    <Card title="Select file"><PermissionGuard action="upload"><label onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); setFile(e.dataTransfer.files[0] ?? null) }} className="flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-strong p-8 text-sm text-sec focus-within:outline focus-within:outline-2"><Upload size={20} aria-hidden />{t('Drag and drop a CSV or Excel file, or click to browse')}<input type="file" accept=".csv,.xlsx,.xls" className="sr-only" onChange={e => setFile(e.target.files?.[0] ?? null)} /></label></PermissionGuard>
      {file && <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">{[['Name', file.name], ['Size', `${fmt(lang, Math.round(file.size / 1024))} KB`], ['Type', file.type || file.name.split('.').pop() || '—']].map(([l, v]) => <div key={l}><dt className="text-xs font-bold text-sec">{t(l)}</dt><dd>{v}</dd></div>)}</dl>}</Card>
    <Card title="Column mapping and preview"><EmptyState /><div className="mt-4 flex justify-end gap-2"><Btn disabled title={t('Needs data integration')}>Back</Btn><Btn v="primary" disabled title={t('Needs data integration')}>Next</Btn></div></Card>
    <Card title="Data quality report"><EmptyState msg="Awaiting data integration" /></Card>
    <Card title="Upload history"><DataTable cols={['File', 'Size', 'Type', 'Date', 'Status']} /></Card></div>
}
