import { Page } from '../../components/ui'
const F = ['region', 'sector', 'rep', 'category', 'segment', 'risk'] as const
export const Opportunities = () => <Page title="Opportunities" desc="Weekly actions, cross-selling and growth" tabs={[
  { id: 'weekly', label: 'Weekly Actions', f: [...F], kpis: ['Open actions', 'Expected value', 'Win-back', 'Retain'],
    blocks: [['Ranked actions', ['Rank', 'Customer code', 'Action type', 'Priority', 'Expected value', 'Reason', 'Feedback'], 8], ['Explanation', 'panel:No action selected', 4], ['Feedback', 'feedback', 12]] },
  { id: 'cross', label: 'Cross-Selling', f: [...F], blocks: [['Selection', 'selectors', 12], ['Recommendations', ['Product', 'Score', 'Reason'], 12], ['Product association', 'scatter', 8], ['Explanation: MSL gap, peer gap, association rules', 'panel:No recommendation selected', 4]] },
  { id: 'growth', label: 'Customer Growth', f: [...F], kpis: ['Growth potential', 'Expected growth value', 'Forecasted growth', 'Missing categories'],
    blocks: [['Growth forecast', 'line', 12, ['3 months', '6 months', '12 months']], ['Growth ranking', ['Customer name', 'Current spend', 'Potential', 'Forecast', 'Gap'], 12], ['Spend vs peer benchmark', 'bar', 6], ['Missing categories', ['Category', 'Customers'], 6]] }]} />
