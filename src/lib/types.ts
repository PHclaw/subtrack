export type BillingCycle = 'monthly' | 'yearly' | 'weekly'

export interface Subscription {
  id: string
  name: string
  cost: number       // in yuan
  cycle: BillingCycle
  category: string
  color: string
  nextBilling: string  // ISO date string
  description?: string
  notify: boolean
}

export interface CategoryDef {
  label: string
  icon: string
  color: string
}

export const CATEGORIES: CategoryDef[] = [
  { label: '娱乐', icon: '🎬', color: '#f43f5e' },
  { label: '工具', icon: '🔧', color: '#6366f1' },
  { label: '生活', icon: '🏠', color: '#10b981' },
  { label: '学习', icon: '📚', color: '#f59e0b' },
  { label: '健身', icon: '💪', color: '#3b82f6' },
  { label: '工作', icon: '💼', color: '#8b5cf6' },
  { label: '其他', icon: '📦', color: '#6b7280' },
]

export const CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月',
  yearly: '年',
  weekly: '周',
}
