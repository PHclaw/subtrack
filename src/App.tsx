import { useState, useMemo } from 'react'
import type { Subscription } from './lib/types'
import { CATEGORIES } from './lib/types'
import { loadSubs, saveSubs } from './lib/store'
import { SEED_SUBS, daysUntil } from './lib/utils'
import AddSubModal from './components/AddSubModal'
import SubCard from './components/SubCard'
import StatsBar from './components/StatsBar'

type SortKey = 'nextBilling' | 'cost' | 'name'

export default function App() {
  const [subs, setSubs] = useState<Subscription[]>(() => {
    const stored = loadSubs()
    return stored.length > 0 ? stored : SEED_SUBS
  })
  const [showModal, setShowModal] = useState(false)
  const [sortKey, setSortKey] = useState<SortKey>('nextBilling')
  const [filterCat, setFilterCat] = useState<string>('全部')

  const persist = (next: Subscription[]) => {
    setSubs(next)
    saveSubs(next)
  }

  const handleAdd = (s: Subscription) => persist([...subs, s])
  const handleDelete = (id: string) => persist(subs.filter(s => s.id !== id))

  const filtered = useMemo(() => {
    let list = [...subs]
    if (filterCat !== '全部') list = list.filter(s => s.category === filterCat)
    list.sort((a, b) => {
      if (sortKey === 'nextBilling') return daysUntil(a.nextBilling) - daysUntil(b.nextBilling)
      if (sortKey === 'cost') return b.cost - a.cost
      return a.name.localeCompare(b.name)
    })
    return list
  }, [subs, sortKey, filterCat])

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <span>💳</span> SubTrack
              </h1>
              <p className="text-xs text-gray-500">订阅管理 · 费用追踪</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              + 添加
            </button>
          </div>

          {/* Sort + Filter */}
          <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
            <select
              value={sortKey}
              onChange={e => setSortKey(e.target.value as SortKey)}
              className="px-2 py-1 bg-gray-800 border border-gray-700 rounded-lg text-xs text-gray-300 outline-none shrink-0"
            >
              <option value="nextBilling">按续费日期</option>
              <option value="cost">按费用</option>
              <option value="name">按名称</option>
            </select>
            {['全部', ...CATEGORIES.map(c => c.label)].map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-2.5 py-1 text-xs rounded-full border shrink-0 transition-colors ${
                  filterCat === cat
                    ? 'border-indigo-500 bg-indigo-900/40 text-indigo-300'
                    : 'border-gray-700 text-gray-400 hover:border-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <StatsBar subs={subs} />

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-3xl mb-2">📭</div>
            <div className="text-sm">暂无订阅记录</div>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(sub => (
              <SubCard key={sub.id} sub={sub} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>

      {showModal && <AddSubModal onAdd={handleAdd} onClose={() => setShowModal(false)} />}
    </div>
  )
}
