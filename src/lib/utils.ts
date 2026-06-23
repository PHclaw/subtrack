import type { Subscription, BillingCycle } from './types'

export function toMonthly(cost: number, cycle: BillingCycle): number {
  if (cycle === 'monthly') return cost
  if (cycle === 'yearly') return cost / 12
  return cost * 4.33
}

export function toYearly(cost: number, cycle: BillingCycle): number {
  if (cycle === 'yearly') return cost
  if (cycle === 'monthly') return cost * 12
  return cost * 52
}

export function daysUntil(dateStr: string): number {
  const target = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  target.setHours(0, 0, 0, 0)
  return Math.round((target.getTime() - today.getTime()) / 86400000)
}

export function nextBillingDate(cycle: BillingCycle, from: string): string {
  const d = new Date(from)
  if (cycle === 'monthly') d.setMonth(d.getMonth() + 1)
  else if (cycle === 'yearly') d.setFullYear(d.getFullYear() + 1)
  else d.setDate(d.getDate() + 7)
  return d.toISOString().slice(0, 10)
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

export function formatCurrency(n: number): string {
  return `¥${n.toFixed(2)}`
}

export const SEED_SUBS: Subscription[] = [
  {
    id: 's1',
    name: 'Netflix',
    cost: 68,
    cycle: 'monthly',
    category: '娱乐',
    color: '#e50914',
    nextBilling: (() => {
      const d = new Date(); d.setDate(15); return d.toISOString().slice(0, 10)
    })(),
    description: '高清影视会员',
    notify: true,
  },
  {
    id: 's2',
    name: 'ChatGPT Plus',
    cost: 20,
    cycle: 'monthly',
    category: '工具',
    color: '#19c37d',
    nextBilling: (() => {
      const d = new Date(); d.setDate(22); return d.toISOString().slice(0, 10)
    })(),
    description: 'AI 助手会员',
    notify: true,
  },
  {
    id: 's3',
    name: 'iCloud 200GB',
    cost: 6,
    cycle: 'monthly',
    category: '工具',
    color: '#3b82f6',
    nextBilling: (() => {
      const d = new Date(); d.setDate(8); return d.toISOString().slice(0, 10)
    })(),
    description: '云存储',
    notify: false,
  },
  {
    id: 's4',
    name: 'Spotify Premium',
    cost: 55,
    cycle: 'monthly',
    category: '娱乐',
    color: '#1db954',
    nextBilling: (() => {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1); return d.toISOString().slice(0, 10)
    })(),
    description: '音乐流媒体',
    notify: true,
  },
  {
    id: 's5',
    name: 'Notion',
    cost: 64,
    cycle: 'monthly',
    category: '工作',
    color: '#374151',
    nextBilling: (() => {
      const d = new Date(); d.setDate(20); return d.toISOString().slice(0, 10)
    })(),
    description: '笔记与协作',
    notify: false,
  },
]
