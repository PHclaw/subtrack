import { useState } from 'react'
import type { Subscription } from '../lib/types'
import { CYCLE_LABELS, CATEGORIES } from '../lib/types'
import { daysUntil, formatDate, toMonthly, formatCurrency } from '../lib/utils'

interface SubCardProps {
  sub: Subscription
  onDelete: (id: string) => void
}

export default function SubCard({ sub, onDelete }: SubCardProps) {
  const [expanded, setExpanded] = useState(false)
  const days = daysUntil(sub.nextBilling)
  const isUrgent = days <= 3
  const isSoon = days <= 7 && days > 3

  const cat = CATEGORIES.find(c => c.label === sub.category)
  const monthlyCost = toMonthly(sub.cost, sub.cycle)

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className={`bg-gray-800 border rounded-xl p-4 cursor-pointer transition-all hover:border-gray-600 ${
        isUrgent ? 'border-red-500/50' : isSoon ? 'border-amber-500/50' : 'border-gray-700'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
          style={{ backgroundColor: sub.color + '22' }}>
          {cat?.icon || '📦'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-medium text-white text-sm truncate">{sub.name}</div>
              <div className="text-xs text-gray-500">{sub.category}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-semibold text-white text-sm">{formatCurrency(sub.cost)}</div>
              <div className="text-xs text-gray-500">/{CYCLE_LABELS[sub.cycle]}</div>
            </div>
          </div>

          {/* Progress bar toward billing */}
          <div className="mt-2">
            <div className="flex justify-between text-[10px] text-gray-500 mb-0.5">
              <span>续费</span>
              <span className={isUrgent ? 'text-red-400' : isSoon ? 'text-amber-400' : 'text-gray-400'}>
                {isUrgent ? '⚠️ 今天到期' : isSoon ? `${days}天后` : `${days}天后`}
              </span>
            </div>
            <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.max(0, Math.min(100, (1 - days / 30) * 100))}%`,
                  backgroundColor: isUrgent ? '#ef4444' : isSoon ? '#f59e0b' : sub.color,
                }}
              />
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">{formatDate(sub.nextBilling)}</div>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-700 space-y-1.5" onClick={e => e.stopPropagation()}>
          {sub.description && (
            <div className="text-xs text-gray-400">{sub.description}</div>
          )}
          <div className="flex justify-between text-xs text-gray-500">
            <span>折算月费</span>
            <span className="text-gray-300">{formatCurrency(monthlyCost)}/月</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">到期提醒</span>
            <span className="text-xs text-gray-300">{sub.notify ? '🔔 开启' : '🔕 关闭'}</span>
          </div>
          <button
            onClick={() => onDelete(sub.id)}
            className="w-full mt-1 py-1.5 text-xs text-red-400 border border-red-900/50 rounded-lg hover:bg-red-900/20 transition-colors"
          >
            🗑 删除订阅
          </button>
        </div>
      )}
    </div>
  )
}
