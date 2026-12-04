import { Link } from 'react-router-dom'
import { Badge, Btn, Card, Page, Tone } from '../../components/ui'
const SEG: [string, Tone, boolean?][] = [['Champions', 'ok'], ['Loyal', 'info'], ['Potential', 'info', true], ['New', 'neu'], ['Needs Attention', 'warn'], ['At Risk', 'bad'], ['Hibernating', 'neu', true], ['Lost', 'bad', true]]
const Legend = () => <Card title="Segments"><div className="flex flex-wrap gap-2">{SEG.map(([s, t, o]) => <Badge key={s} tone={t} outlined={o}>{s}</Badge>)}</div></Card>
export const Customers = () => <Page title="Customer Health and Intelligence" desc="Directory, segmentation and retention risk"
  actions={<Link to="/customers/preview"><Btn>Open Customer 360</Btn></Link>} tabs={[
  { id: 'directory', label: 'Directory', f: ['region', 'sector', 'rep', 'segment', 'risk'], kpis: ['Active', 'Declining', 'At risk', 'Lost'], blocks: [['Customers', ['Code', 'Sector', 'Region', 'Rep', 'Segment', 'Status', 'Risk', 'Last purchase', 'Total sales'], 12]] },
  { id: 'segmentation', label: 'Segmentation', f: ['region', 'sector', 'rep', 'segment'], blocks: [['RFM segments', 'bar', 8], ['Value vs growth potential', 'scatter', 12]], node: <Legend /> },
  { id: 'risk', label: 'Risk and Retention', f: ['region', 'sector', 'rep', 'risk'],
    blocks: [['Customer risk', ['Code', 'Risk', 'Purchasing decline', 'Last purchase'], 8], ['Risk explanation', 'panel:No customer selected', 4], ['Category alerts', 'panel', 12]] }]} />
