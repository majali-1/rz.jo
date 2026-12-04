import { useParams } from 'react-router-dom'
import { Card, DataTable, Page, ctl, useT } from '../../components/ui'
function History() {
  const t = useT()
  return <Card title="Purchase history"><div className="mb-4 flex flex-wrap gap-2">{['From', 'To'].map(l => <input key={l} type="date" aria-label={t(l)} className={ctl} />)}
    <select disabled title={t('Awaiting data integration')} aria-label={t('Product')} className={ctl}><option>{t('Product')}</option></select></div><DataTable cols={['Date', 'Product', 'Quantity', 'Amount']} /></Card>
}
export function Customer360() {
  const { customerId } = useParams(); const t = useT(); const selected = !!customerId && customerId !== 'preview'
  const strip = <Card><dl className="grid gap-4 sm:grid-cols-4">{['Customer name', 'Sector', 'Region', 'Representative'].map(l => <div key={l}><dt className="text-xs font-bold text-sec">{t(l)}</dt><dd className="font-bold">—</dd></div>)}</dl>
    {selected ? <p role="alert" className="mt-2 text-sm text-red">{t('Customer not found or you do not have access to it')}</p> : <p className="mt-2 text-sm text-muted">{t('No customer selected')}</p>}</Card>
  return <Page title="Customer 360" desc="Single-customer profile" top={strip} tabs={[
    { id: 'overview', label: 'Overview', kpis: ['RFM class', 'ABC class', 'Churn risk', 'Reorder cycle', 'Growth headroom'], blocks: [['Churn risk reasons', 'panel:No customer selected', 12], ['Growth forecast', 'line', 12]] },
    { id: 'purchases', label: 'Purchases', node: <History />, blocks: [['Purchase timeline', 'line', 6], ['Top purchased products', 'bar', 6]] },
    { id: 'recs', label: 'Recommendations', kpis: ['MSL coverage'], blocks: [['Missing MSL products', ['Product', 'Category'], 12], ['Top 10 recommendations', ['Rank', 'Product', 'Reason (English)', 'Reason (Arabic)'], 12]] },
    { id: 'feedback', label: 'Feedback', blocks: [['Feedback history', ['Date', 'Feedback', 'By'], 12]] }]} />
}
