import { lazy, ReactNode, Suspense } from 'react'
import { LoadingState, Tabs } from '../components/ui'
import { ACCESS, HOME, NAV, PageId } from '../config/roles'
import { usePrefs } from '../contexts/prefs'
const Executive = lazy(() => import('./executive/Executive').then(m => ({ default: m.Executive })))
const Sales = lazy(() => import('./sales/Sales').then(m => ({ default: m.Sales })))
const Customers = lazy(() => import('./customers/Customers').then(m => ({ default: m.Customers })))
const Opportunities = lazy(() => import('./opportunities/Opportunities').then(m => ({ default: m.Opportunities })))
const Products = lazy(() => import('./products/Products').then(m => ({ default: m.Products })))
const Admin = lazy(() => import('./admin/Admin').then(m => ({ default: m.Admin })))
const VIEW: Record<PageId, ReactNode> = { executive: <Executive />, sales: <Sales />, customers: <Customers />, opportunities: <Opportunities />, products: <Products />, admin: <Admin /> }
// One page for everyone: the sections a role may see are its tabs (admin sees all).
export function Workspace() {
  const { role } = usePrefs()
  const tabs = NAV.filter(n => ACCESS[n.id].includes(role)).map(n => ({ id: n.id, label: n.label }))
  return <Tabs param="section" initial={HOME[role].slice(1)} tabs={tabs}>{id => <Suspense fallback={<LoadingState />}>{VIEW[id as PageId]}</Suspense>}</Tabs>
}
