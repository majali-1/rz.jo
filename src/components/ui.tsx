import { ButtonHTMLAttributes, KeyboardEvent, ReactNode, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpDown, BarChart3, Download, Inbox, SlidersHorizontal, X } from 'lucide-react'
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, ScatterChart, Scatter, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts'
import { ColumnDef, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { usePrefs } from '../contexts/prefs'
import { ALLOW, Action } from '../config/roles'
import { fmt } from '../utils/format'

export type Row = Record<string, string | number>
const NONE: Row[] = []
export const NEEDS = 'Needs data integration'
export const ctl = 'h-10 rounded-md border border-strong bg-surface px-3 text-sm text-tx disabled:bg-surface2'
export const useT = () => { const { t } = useTranslation(); return (s: string) => String(t(s)) }

export function PermissionGuard({ action, children }: { action: Action; children: ReactNode }) {
  const { role } = usePrefs(); return ALLOW[action].includes(role) ? <>{children}</> : null
}
export function Btn({ v = 'secondary', icon, children, ...p }: { v?: 'primary' | 'secondary' | 'ghost' | 'danger'; icon?: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const t = useT()
  const c = { primary: 'bg-primary text-onprimary', secondary: 'border border-strong bg-surface text-tx', ghost: 'text-link hover:bg-surface2', danger: 'bg-[#D92527] text-white' }[v]
  return <button type="button" {...p} className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45 ${c}`}>{icon}{typeof children === 'string' ? t(children) : children}</button>
}
export function Card({ title, action, children }: { title?: string; action?: ReactNode; children: ReactNode }) {
  const t = useT()
  return <section className="rounded-lg border border-line bg-surface p-4">{(title || action) && <header className="mb-4 flex items-center justify-between gap-2"><h2 className="text-base font-bold">{title && t(title)}</h2>{action}</header>}{children}</section>
}
export function EmptyState({ msg = 'No data to display' }: { msg?: string }) {
  const t = useT()
  return <div className="flex min-h-32 flex-col items-center justify-center gap-1 text-center text-sm text-muted"><Inbox size={20} aria-hidden /><span className="font-bold text-sec">{t(msg)}</span><span>{t('Awaiting data integration')}</span></div>
}
export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  const t = useT(); return <div role="alert" className="flex min-h-32 flex-col items-center justify-center gap-2 text-sm text-red">{t('Something went wrong. Please try again.')}{onRetry && <Btn onClick={onRetry}>Retry</Btn>}</div>
}
export const LoadingState = () => <div aria-busy className="h-32 animate-pulse rounded-lg bg-surface2" />
export function EmptyChart({ title }: { title: string }) {
  const t = useT()
  return <div role="img" aria-label={`${t(title)}: ${t('Awaiting data integration')}`} className="flex h-64 flex-col items-center justify-center gap-2 rounded-md border border-dashed border-strong text-sm text-muted"><BarChart3 size={20} aria-hidden />{t('Awaiting data integration')}</div>
}
export function KPICard({ label }: { label: string }) {
  const t = useT()
  return <div className="rounded-lg border border-line bg-surface p-4"><p className="text-xs font-bold text-sec">{t(label)}</p><p className="mt-2 text-[28px] font-bold leading-9">—</p><p className="text-xs text-muted">{t('Awaiting data integration')}</p></div>
}
const LOGO_SOURCES = ['/assets/logo.png', 'https://rz.jo/cdn/shop/files/logo1.png?v=1765439878&width=512']
export function Logo({ className = 'h-8' }: { className?: string }) { // shows the whole logo; tries the next source on error, then a text mark
  const [i, setI] = useState(0)
  return i < LOGO_SOURCES.length
    ? <img key={i} src={LOGO_SOURCES[i]} alt="RZ Jordan" referrerPolicy="no-referrer" onError={() => setI(i + 1)} className={`${className} w-auto max-w-full rounded bg-white object-contain p-1.5`} />
    : <span className="rounded bg-white px-2 py-1 text-sm font-bold text-navy">RZ</span>
}
export type Tone = 'ok' | 'warn' | 'bad' | 'info' | 'neu'
export function Badge({ tone, outlined, children }: { tone: Tone; outlined?: boolean; children: string }) {
  const t = useT()
  return <span style={{ color: `var(--${tone}-fg)`, background: outlined ? 'transparent' : `var(--${tone}-bg)` }} className={`inline-flex h-6 items-center rounded px-2 text-xs font-bold ${outlined ? 'border border-current' : ''}`}>{t(children)}</span>
}

type ChartKind = 'line' | 'bar' | 'pie' | 'scatter'
const COL = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)']
export function ChartCard({ title, kind, data = NONE, toggle }: { title: string; kind: ChartKind; data?: Row[]; toggle?: string[] }) {
  const t = useT(); const [tg, setTg] = useState(toggle?.[0])
  const action = toggle && <div role="group" className="flex rounded-md border border-strong p-0.5">{toggle.map(x => <button key={x} aria-pressed={tg === x} onClick={() => setTg(x)} className={`rounded px-2 py-1 text-xs font-bold ${tg === x ? 'bg-primary text-onprimary' : 'text-sec'}`}>{t(x)}</button>)}</div>
  return <Card title={title} action={action}>{data.length === 0 ? <EmptyChart title={title} /> : <div dir="ltr" className="h-64" role="img" aria-label={t(title)}><ResponsiveContainer>
    {kind === 'pie' ? <PieChart><Pie data={data} dataKey="y" nameKey="x" fill={COL[0]} /><Tooltip /><Legend /></PieChart>
    : kind === 'scatter' ? <ScatterChart><CartesianGrid vertical={false} /><XAxis dataKey="x" /><YAxis dataKey="y" /><Tooltip /><Scatter data={data} fill={COL[0]} /></ScatterChart>
    : kind === 'bar' ? <BarChart data={data}><CartesianGrid vertical={false} /><XAxis dataKey="x" /><YAxis /><Tooltip /><Legend /><Bar dataKey="y" fill={COL[0]} /></BarChart>
    : <LineChart data={data}><CartesianGrid vertical={false} /><XAxis dataKey="x" /><YAxis /><Tooltip /><Legend /><Line dataKey="y" stroke={COL[0]} /></LineChart>}
  </ResponsiveContainer></div>}</Card>
}

export function DataTable({ cols, data = NONE, onRowClick }: { cols: string[]; data?: Row[]; onRowClick?: (r: Row) => void }) {
  const t = useT(); const { lang } = usePrefs(); const [q, setQ] = useState('')
  const columns = useMemo<ColumnDef<Row>[]>(() => cols.map(c => ({ id: c, header: t(c), accessorFn: (r: Row) => r[c] })), [cols, t])
  const tb = useReactTable({ data, columns, state: { globalFilter: q }, onGlobalFilterChange: setQ, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel(), getPaginationRowModel: getPaginationRowModel() })
  const n = tb.getPageCount()
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center gap-2"><input value={q} onChange={e => setQ(e.target.value)} aria-label={t('Search')} placeholder={t('Search')} className={`${ctl} w-56`} />
      <details className="relative"><summary className={`${ctl} flex cursor-pointer items-center`}>{t('Columns')}</summary><div className="absolute z-20 mt-1 min-w-40 rounded-md border border-line bg-surface p-2 shadow-md">{tb.getAllLeafColumns().map(c => <label key={c.id} className="flex items-center gap-2 py-1 text-sm"><input type="checkbox" checked={c.getIsVisible()} onChange={c.getToggleVisibilityHandler()} />{String(c.columnDef.header)}</label>)}</div></details></div>
    <div className="max-h-96 overflow-auto rounded-md border border-line"><table className="w-full text-start text-sm"><thead className="sticky top-0 bg-surface2">{tb.getHeaderGroups().map(g => <tr key={g.id}>{g.headers.map(h => <th key={h.id} className="h-10 whitespace-nowrap px-3 text-start text-xs font-bold" aria-sort={h.column.getIsSorted() === 'asc' ? 'ascending' : h.column.getIsSorted() === 'desc' ? 'descending' : 'none'}><button className="inline-flex items-center gap-1" onClick={h.column.getToggleSortingHandler()}>{flexRender(h.column.columnDef.header, h.getContext())}<ArrowUpDown size={14} aria-hidden /></button></th>)}</tr>)}</thead>
      <tbody>{tb.getRowModel().rows.map(r => <tr key={r.id} onClick={() => onRowClick?.(r.original)} className="h-12 cursor-pointer border-t border-line hover:bg-surface2">{r.getVisibleCells().map(c => <td key={c.id} className="px-3">{flexRender(c.column.columnDef.cell, c.getContext())}</td>)}</tr>)}</tbody></table>
      {data.length === 0 && <EmptyState />}</div>
    <div className="flex items-center justify-between text-sm text-sec"><span>{t('Page')} {data.length ? `${fmt(lang, tb.getState().pagination.pageIndex + 1)} / ${fmt(lang, n)}` : '— / —'}</span>
      <div className="flex items-center gap-2"><select aria-label={t('Rows per page')} className={ctl} value={tb.getState().pagination.pageSize} onChange={e => tb.setPageSize(Number(e.target.value))}>{[10, 25, 50].map(s => <option key={s} value={s}>{fmt(lang, s)}</option>)}</select>
        <Btn disabled={!tb.getCanPreviousPage()} onClick={() => tb.previousPage()}>Previous</Btn><Btn disabled={!tb.getCanNextPage()} onClick={() => tb.nextPage()}>Next</Btn></div></div></div>
}

export function Tabs({ tabs, children, param = 'tab', initial }: { tabs: { id: string; label: string }[]; children: (id: string) => ReactNode; param?: string; initial?: string }) {
  const [sp, setSp] = useSearchParams(); const t = useT()
  const cur = tabs.find(x => x.id === sp.get(param))?.id ?? tabs.find(x => x.id === initial)?.id ?? tabs[0].id
  const go = (id: string) => { const n = new URLSearchParams(sp); n.set(param, id); setSp(n, { replace: true }) }
  const key = (e: KeyboardEvent, i: number) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) go(tabs[(i + (document.dir === 'rtl' ? -d : d) + tabs.length) % tabs.length].id) }
  return <div><div role="tablist" className="mb-4 flex overflow-x-auto border-b border-line">{tabs.map((x, i) => <button key={x.id} role="tab" aria-selected={cur === x.id} tabIndex={cur === x.id ? 0 : -1} onKeyDown={e => key(e, i)} onClick={() => go(x.id)} className={`h-11 shrink-0 px-4 text-sm font-bold ${cur === x.id ? 'border-b-2 border-brand text-tx' : 'text-sec'}`}>{t(x.label)}</button>)}</div><div role="tabpanel">{children(cur)}</div></div>
}

export function Overlay({ open, onClose, title, drawer, start, children, footer }: { open: boolean; onClose: () => void; title: string; drawer?: boolean; start?: boolean; children: ReactNode; footer?: ReactNode }) {
  const t = useT()
  useEffect(() => { if (!open) return; const h = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', h); return () => removeEventListener('keydown', h) }, [open, onClose])
  if (!open) return null
  return <div className={`fixed inset-0 z-50 flex bg-navy/50 ${drawer ? (start ? 'justify-start' : 'justify-end') : 'items-center justify-center'}`} onClick={onClose}>
    <div role="dialog" aria-modal="true" aria-label={t(title)} onClick={e => e.stopPropagation()} className={`flex max-h-full flex-col border border-line bg-surface ${drawer ? `h-full max-w-full ${start ? 'w-80' : 'w-[480px]'}` : 'w-[560px] max-w-[calc(100%-2rem)] rounded-xl'}`}>
      <div className="flex items-center justify-between border-b border-line p-4"><h2 className="font-bold">{t(title)}</h2><button autoFocus aria-label={t('Close')} onClick={onClose}><X size={20} /></button></div>
      <div className="flex-1 overflow-auto p-4">{children}</div>{footer && <div className="flex justify-end gap-2 border-t border-line p-4">{footer}</div>}</div></div>
}

export type Filt = 'date' | 'compare' | 'region' | 'sector' | 'channel' | 'rep' | 'brand' | 'category' | 'segment' | 'risk'
const LABEL: Record<Filt, string> = { date: 'Date range', compare: 'Compare with', region: 'Region', sector: 'Sector', channel: 'Channel', rep: 'Rep', brand: 'Brand', category: 'Category', segment: 'Segment', risk: 'Risk' }
const PRESETS = ['Last 7 days', 'Last 30 days', 'This month', 'This quarter', 'This year', 'Custom']
const COMPARE = ['Previous period', 'Previous year']
export function FilterBar({ show }: { show: Filt[] }) {
  const t = useT(); const { lang } = usePrefs(); const [sp, setSp] = useSearchParams(); const [open, setOpen] = useState(false)
  const range = sp.get('range'); const cmp = sp.get('compare')
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); setSp(n, { replace: true }) }
  const clear = () => { const n = new URLSearchParams(sp); n.delete('range'); n.delete('compare'); setSp(n, { replace: true }) }
  const count = fmt(lang, (range ? 1 : 0) + (cmp ? 1 : 0))
  return <aside className="self-start lg:sticky lg:top-20">
    <button aria-expanded={open} onClick={() => setOpen(!open)} className="mb-2 flex h-10 w-full items-center justify-between rounded-md border border-line bg-surface px-3 text-sm font-bold lg:hidden"><span className="flex items-center gap-2"><SlidersHorizontal size={16} aria-hidden />{t('Filters')}</span><span>{count}</span></button>
    <div className={`${open ? 'block' : 'hidden'} space-y-4 rounded-lg border border-line bg-surface p-4 lg:block`}>
      <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-base font-bold"><SlidersHorizontal size={16} aria-hidden />{t('Filters')}</h2><span className="rounded bg-surface2 px-2 text-xs font-bold">{count}</span></div>
      {show.map(f => f === 'date'
        ? <fieldset key={f}><legend className="mb-2 text-xs font-bold text-sec">{t(LABEL[f])}</legend><div className="flex flex-wrap gap-1">{PRESETS.map(p => <button key={p} type="button" aria-pressed={range === p} onClick={() => set('range', range === p ? '' : p)} className={`rounded-full border px-3 py-1 text-xs font-bold ${range === p ? 'border-primary bg-primary text-onprimary' : 'border-strong text-sec'}`}>{t(p)}</button>)}</div>
          {range === 'Custom' && <div className="mt-2 grid gap-2">{['From', 'To'].map(l => <input key={l} type="date" aria-label={t(l)} className={`${ctl} w-full`} />)}</div>}</fieldset>
        : f === 'compare'
        ? <label key={f} className="block"><span className="mb-1 block text-xs font-bold text-sec">{t(LABEL[f])}</span><select value={cmp ?? ''} onChange={e => set('compare', e.target.value)} className={`${ctl} w-full`}><option value="">{t('No comparison')}</option>{COMPARE.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></label>
        : <label key={f} className="block"><span className="mb-1 block text-xs font-bold text-sec">{t(LABEL[f])}</span><select disabled title={t('Awaiting data integration')} className={`${ctl} w-full`}><option>{t('Awaiting data integration')}</option></select></label>)}
      <Btn v="ghost" disabled={!range && !cmp} onClick={clear}>Clear all</Btn></div></aside>
}

export type Kind = 'line' | 'bar' | 'pie' | 'scatter' | string[] | `panel${string}` | 'feedback' | 'selectors'
export type B = [title: string, kind: Kind, span: number, toggle?: string[]]
export type TabCfg = { id: string; label: string; f?: Filt[]; kpis?: string[]; blocks?: B[]; node?: ReactNode; add?: string }
const SPAN: Record<number, string> = { 12: 'lg:col-span-12', 8: 'lg:col-span-8', 6: 'lg:col-span-6', 4: 'lg:col-span-4', 3: 'lg:col-span-3' }
const FEEDBACK = ['Contacted', 'Order placed', 'Not interested', 'Business closed', 'Bought from competitor', 'Product not suitable']
export function Blocks({ items, onRow }: { items: B[]; onRow?: (r: Row) => void }) {
  const t = useT()
  return <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">{items.map(([title, kind, span, toggle]) => <div key={title} className={SPAN[span]}>
    {Array.isArray(kind) ? <Card title={title}><DataTable cols={kind} onRowClick={onRow} /></Card>
    : kind === 'feedback' ? <Card title={title}><PermissionGuard action="feedback"><div className="flex flex-wrap gap-2">{FEEDBACK.map(f => <Btn key={f} disabled title={t(NEEDS)}>{f}</Btn>)}</div></PermissionGuard></Card>
    : kind === 'selectors' ? <Card title={title}><div className="flex flex-wrap gap-4">{['Customer', 'Product'].map(s => <label key={s}><span className="mb-1 block text-xs font-bold text-sec">{t(s)}</span><select disabled title={t('Awaiting data integration')} className={ctl}><option>{t('Awaiting data integration')}</option></select></label>)}</div></Card>
    : kind.startsWith('panel') ? <Card title={title}><EmptyState msg={kind.slice(6) || undefined} /></Card>
    : <ChartCard title={title} kind={kind as ChartKind} toggle={toggle} />}</div>)}</div>
}
function TabBody({ c, onRow }: { c: TabCfg; onRow?: (r: Row) => void }) {
  const [open, setOpen] = useState(false)
  const main = <div className="min-w-0 space-y-4">
    {c.add && <PermissionGuard action="manageUsers"><div className="flex justify-end"><Btn v="primary" onClick={() => setOpen(true)}>{c.add}</Btn></div></PermissionGuard>}
    {c.node}{c.kpis && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{c.kpis.map(k => <KPICard key={k} label={k} />)}</div>}
    {c.blocks && <Blocks items={c.blocks} onRow={onRow} />}
    {c.add && <Overlay open={open} onClose={() => setOpen(false)} title={c.add} footer={<><Btn onClick={() => setOpen(false)}>Cancel</Btn><Btn v="primary" disabled title="Needs data integration">Save</Btn></>}><EmptyState /></Overlay>}</div>
  return c.f ? <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]"><FilterBar show={c.f} />{main}</div> : main
}
export function Page({ title, desc, tabs, actions, top, exp = true, onRow }: { title: string; desc: string; tabs: TabCfg[]; actions?: ReactNode; top?: ReactNode; exp?: boolean; onRow?: (r: Row) => void }) {
  const t = useT()
  return <div className="space-y-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><div className="mb-2 h-1 w-10 bg-brand" /><h1 className="text-2xl font-bold lg:text-[32px]">{t(title)}</h1><p className="text-sm text-sec">{t(desc)}</p></div>
    <div className="flex gap-2">{actions}{exp && <PermissionGuard action="export"><Btn disabled icon={<Download size={16} />} title={t(NEEDS)}>Export</Btn></PermissionGuard>}</div></div>
    {top}{tabs.length > 1 ? <Tabs tabs={tabs}>{id => <TabBody c={tabs.find(x => x.id === id)!} onRow={onRow} />}</Tabs> : <TabBody c={tabs[0]} onRow={onRow} />}</div>
}
