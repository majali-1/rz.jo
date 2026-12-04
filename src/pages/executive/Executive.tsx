import { Page } from '../../components/ui'
export const Executive = () => <Page title="Executive Overview" desc="Key indicators for management" tabs={[{ id: 'main', label: 'Overview', f: ['date'],
  kpis: ['Total Sales', 'Active Customers', 'At-Risk Customers', 'Growth Opportunities'],
  blocks: [['Customer health', 'bar', 6], ['Business alerts', 'panel', 6], ['Top performance changes', ['Item', 'Change'], 6], ['Priority opportunities', ['Customer name', 'Action type', 'Priority', 'Expected value'], 6]] }]} />
