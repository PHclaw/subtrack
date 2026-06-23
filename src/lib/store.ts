import type { Subscription } from './types'

const STORAGE_KEY = 'st_subscriptions'

export function loadSubs(): Subscription[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveSubs(subs: Subscription[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subs))
}

export function genId(): string {
  return Math.random().toString(36).slice(2)
}
