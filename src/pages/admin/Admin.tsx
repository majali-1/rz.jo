import { Page } from '../../components/ui'
import { DataManagement } from './DataManagement'
export const Admin = () => <Page title="Administration" desc="Users, mappings, settings and data" exp={false} tabs={[
  { id: 'users', label: 'Users', add: 'Add user', blocks: [['Users', ['Name', 'Email', 'Role', 'Status', 'Last sign-in'], 12]] },
  { id: 'mappings', label: 'Mappings', add: 'Add mapping', blocks: [['Customer segment', ['Source', 'Target'], 6], ['Representative', ['Source', 'Target'], 6], ['Channel', ['Source', 'Target'], 6], ['Region', ['Source', 'Target'], 6]] },
  { id: 'msl', label: 'MSL', add: 'Add MSL entry', blocks: [['MSL', ['Segment', 'Category', 'Product'], 12]] },
  { id: 'settings', label: 'Settings', blocks: [['System settings', 'panel', 6], ['Analytical thresholds', 'panel', 6]] },
  { id: 'schedule', label: 'Schedule', blocks: [['Update schedule', 'panel', 12]] },
  { id: 'audit', label: 'Audit log', blocks: [['Audit log', ['Date', 'User', 'Action', 'Details'], 12]] },
  { id: 'data', label: 'Data Management', node: <DataManagement /> }]} />
