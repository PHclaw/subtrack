import type { Subscription } from '../lib/types'
import { toMonthly, toYearly, daysUntil, formatCurrency } from '../lib/utils'

interface StatsBarProps {
  subs: Subscription[]
}

export default function StatsBar({ subs }: StatsBarProps) {
  const totalMonthly = subs.reduce((s, sub) => s + toMonthly(sub.cost, sub.cycle), 0)
  const totalYearly = subs.reduce((s, sub) => s + toYearly(sub.cost, sub.cycle), 0)

  const urgent = subs.filter(s => daysUntil(s.nextBilling) <= 3)
  const soon = subs.filter(s => {
    const d = daysUntil(s.nextBilling)
    return d > 3 && d <= 7
  })

  const avgCost = subs.length > 0 ? totalMonthly / subs.length : 0

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-3">
        <div className="text-xs text-gray-400 mb-1">💰 月总计</div>
        <div className="text-xl font-bold text-white">{formatCurrency(totalMonthly)}</div>
        <div className="text-xs text-gray-500 mt-0.5">≈ {formatCurrency(totalYearly)}/年</div>
      </div>
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-3">
        <div className="text-xs text-gray-400 mb-1">📋 订阅数</div>
        <div className="text-xl font-bold text-white">{subs.length}</div>
        <div className="text-xs text-gray-500 mt-0.5">活跃订阅</div>
      </div>
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-3">
        <div className="text-xs text-gray-400 mb-1">⚡ 平均</div>
        <div className="text-xl font-bold text-white">{formatCurrency(avgCost)}</div>
        <div className="text-xs text-gray-500 mt-0.5">每订阅/月</div>
      </div>
      <div className={`border rounded-xl p-3 ${urgent.length > 0 ? 'bg-red-900/20 border-red-800/40' : soon.length > 0 ? 'bg-amber-900/20 border-amber-800/40' : 'bg-gray-800 border-gray-700'}`}>
        <div className="text-xs text-gray-400 mb-1">⏰ 近期</div>
        <div className={`text-xl font-bold ${urgent.length > 0 ? 'text-red-400' : soon.length > 0 ? 'text-amber-400' : 'text-white'}`}>
          {urgent.length > 0 ? `⚠️ ${urgent.length}` : soon.length > 0 ? `${soon.length}个` : '✅ 无'}
        </div>
        <div className="text-xs text-gray-500 mt-0.5">
          {urgent.length > 0 ? '即将到期' : soon.length > 0 ? '7天内续费' : '暂无提醒'}
        </div>
      </div>
    </div>
  )
}
