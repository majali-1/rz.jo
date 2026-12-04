import { Page } from '../../components/ui'
import { SeasonControls } from './SeasonControls'
export const Sales = () => <Page title="Sales Performance" desc="Detailed sales analysis" tabs={[
  { id: 'performance', label: 'Performance', f: ['date', 'compare', 'region', 'sector', 'channel', 'rep', 'brand', 'category'], kpis: ['Total Sales', 'Total Invoices', 'Average Basket Value', 'Return Rate'],
    blocks: [['Sales trend', 'line', 12, ['Monthly', 'Daily']], ['Breakdown', 'bar', 12, ['Region', 'Sector', 'Channel', 'Category', 'Brand']], ['Rep performance', ['Rep', 'Region', 'Customers', 'Sales', 'Growth'], 6], ['Period comparison', 'bar', 6],
      ['Top and bottom products', ['Product', 'Sales'], 6], ['Growth decomposition', 'bar', 6], ['Geographic sales analysis', 'panel', 12], ['Sales table', ['Region', 'Sector', 'Channel', 'Category', 'Brand', 'Sales'], 12]] },
  { id: 'seasonal', label: 'Seasonal Analysis', node: <SeasonControls />, kpis: ['Season sales', 'Vs previous season', 'Active customers in season'], blocks: [['Season comparison', 'bar', 8], ['Top products in season', ['Product', 'Sales'], 4]] }]} />
