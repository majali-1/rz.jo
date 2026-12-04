import { useState } from 'react'
import { EmptyState, Overlay, Page } from '../../components/ui'
export function Products() {
  const [open, setOpen] = useState(false)
  return <><Page title="Product Performance" desc="Classification, trends and returns" onRow={() => setOpen(true)} tabs={[{ id: 'main', label: 'Overview', f: ['date', 'brand', 'category'],
    kpis: ['Total products', 'Return Rate', 'Slow movers', 'Brands'],
    blocks: [['ABC / XYZ matrix', 'scatter', 6], ['Performance trend', 'line', 6], ['Returns', 'bar', 4], ['Brand distribution', 'pie', 4], ['Slow movers', ['RZ Number', 'Name', 'Sales'], 4],
      ['Products', ['RZ Number', 'Name', 'Category', 'Brand', 'ABC', 'XYZ', 'Sales', 'Return rate'], 12]] }]} />
    <Overlay drawer open={open} onClose={() => setOpen(false)} title="Product details"><EmptyState /></Overlay></>
}
