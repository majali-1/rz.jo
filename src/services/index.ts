import type { Customer, Opportunity, Product, Result, Sale, User } from '../types'
// Future API boundary. v0.1: no network, always "no data".
export interface AnalyticsService { customers(): Promise<Result<Customer[]>>; products(): Promise<Result<Product[]>>; sales(): Promise<Result<Sale[]>>; opportunities(): Promise<Result<Opportunity[]>>; users(): Promise<Result<User[]>> }
const none = async () => ({ status: 'no-data' }) as const
export const analyticsService: AnalyticsService = { customers: none, products: none, sales: none, opportunities: none, users: none }
