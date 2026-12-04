export const ROLES = ['admin', 'executive', 'manager', 'rep', 'analyst'] as const
export type Role = (typeof ROLES)[number]
export type PageId = 'executive' | 'sales' | 'customers' | 'opportunities' | 'products' | 'admin'
export const ROLE_LABEL: Record<Role, string> = { admin: 'Administrator', executive: 'Executive', manager: 'Sales Manager', rep: 'Customer Monitor', analyst: 'Analyst' }
export const HOME: Record<Role, string> = { admin: '/executive', executive: '/executive', manager: '/sales', rep: '/opportunities', analyst: '/products' }
// Admin is in every list. Edit here to change who sees what.
export const ACCESS: Record<PageId, Role[]> = {
  executive: ['admin', 'executive', 'manager'], sales: ['admin', 'manager'], customers: ['admin', 'manager', 'rep'], opportunities: ['admin', 'rep'],
  products: ['admin', 'manager', 'analyst'], admin: ['admin'] }
export type Action = 'export' | 'feedback' | 'manageUsers' | 'editSettings' | 'upload' | 'audit'
export const ALLOW: Record<Action, Role[]> = { export: ['admin', 'executive', 'manager', 'analyst'], feedback: ['admin', 'manager', 'rep'], manageUsers: ['admin'], editSettings: ['admin'], upload: ['admin'], audit: ['admin'] }
export const NAV: { id: PageId; path: string; label: string }[] = [
  { id: 'executive', path: '/executive', label: 'Executive' }, { id: 'sales', path: '/sales', label: 'Sales' }, { id: 'customers', path: '/customers', label: 'Customers' },
  { id: 'opportunities', path: '/opportunities', label: 'Opportunities' }, { id: 'products', path: '/products', label: 'Products' }, { id: 'admin', path: '/admin', label: 'Admin' }]
