import { useState } from 'react'
import { CATEGORIES, CYCLE_LABELS, type BillingCycle, type Subscription } from '../lib/types'
import { genId } from '../lib/store'

interface AddSubModalProps {
  onAdd: (s: Subscription) => void
  onClose: () => void
}

export default function AddSubModal({ onAdd, onClose }: AddSubModalProps) {
  const [name, setName] = useState('')
  const [cost, setCost] = useState('')
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const [category, setCategory] = useState('工具')
  const [color, setColor] = useState(CATEGORIES[1].color)
  const [nextBilling, setNextBilling] = useState(new Date().toISOString().slice(0, 10))
  const [description, setDescription] = useState('')
  const [notify, setNotify] = useState(true)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !cost) return
    onAdd({
      id: genId(),
      name: name.trim(),
      cost: parseFloat(cost),
      cycle,
      category,
      color,
      nextBilling,
      description: description.trim(),
      notify,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-700 sticky top-0 bg-gray-800">
          <h2 className="text-lg font-semibold text-white">➕ 添加订阅</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs text-gray-400 mb-1 block">订阅名称</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="如：Netflix" required
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">费用</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">¥</span>
                <input type="number" value={cost} onChange={e => setCost(e.target.value)}
                  placeholder="0.00" step="0.01" min="0" required
                  className="w-full pl-7 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">计费周期</label>
              <select value={cycle} onChange={e => setCycle(e.target.value as BillingCycle)}
                className="w-full px-2 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm">
                {(Object.keys(CYCLE_LABELS) as BillingCycle[]).map(c => (
                  <option key={c} value={c}>{CYCLE_LABELS[c]}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">分类</label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map(cat => (
                <button key={cat.label} type="button" onClick={() => { setCategory(cat.label); setColor(cat.color) }}
                  className={`px-2.5 py-1 text-xs rounded-full border transition-colors flex items-center gap-1 ${
                    category === cat.label ? 'border-indigo-500 bg-indigo-900/40 text-indigo-300' : 'border-gray-600 text-gray-400 hover:border-gray-500'
                  }`}>
                  <span>{cat.icon}</span>{cat.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">下次续费日期</label>
            <input type="date" value={nextBilling} onChange={e => setNextBilling(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm" />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">备注（可选）</label>
            <input type="text" value={description} onChange={e => setDescription(e.target.value)}
              placeholder="一句话描述"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm outline-none" />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="notify" checked={notify} onChange={e => setNotify(e.target.checked)}
              className="accent-indigo-500 w-4 h-4" />
            <label htmlFor="notify" className="text-xs text-gray-400">到期提醒</label>
          </div>
          <button type="submit"
            disabled={!name.trim() || !cost}
            className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            ✅ 添加订阅
          </button>
        </form>
      </div>
    </div>
  )
}
