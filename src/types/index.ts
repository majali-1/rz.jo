export type Customer = { code: string; sector: string; region: string; rep: string; segment: string; status: string; risk: string }
export type Product = { rzNumber: string; name: string; category: string; brand: string }
export type Sale = { date: string; customerCode: string; rzNumber: string; amount: number }
export type Opportunity = { rank: number; customerCode: string; type: 'win-back' | 'retain' | 'cross-sell' | 'grow'; priority: string; expectedValue: number }
export type User = { name: string; email: string; role: string; status: string; lastSignIn: string }
export type Result<T> = { status: 'no-data' } | { status: 'ok'; data: T }
