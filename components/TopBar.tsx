'use client'

import type { SortKey } from '@/lib/types'

interface Props {
  search: string
  onSearch: (s: string) => void
  sort: SortKey
  onSort: (s: SortKey) => void
  onAdd: () => void
  totalCount: number
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'updatedAt', label: 'Recent' },
  { value: 'createdAt', label: 'Oldest' },
  { value: 'name',      label: 'A–Z' },
  { value: 'favorite',  label: 'Stars first' },
]

export function TopBar({ search, onSearch, sort, onSort, onAdd, totalCount }: Props) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-3">
        {/* Logo / Title */}
        <div className="flex items-center gap-2 mr-2 flex-shrink-0">
          <span className="text-indigo-600 text-lg">◈</span>
          <span className="font-semibold text-slate-900 text-sm">Mainframe</span>
          {totalCount > 0 && (
            <span className="text-xs text-slate-400 font-normal">{totalCount}</span>
          )}
        </div>

        {/* Search */}
        <div className="flex-1 max-w-sm">
          <input
            type="search"
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Search projects…"
            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
          />
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={e => onSort(e.target.value as SortKey)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white text-slate-600 hover:border-slate-400 transition-colors appearance-none cursor-pointer hidden sm:block"
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Add button */}
        <button
          onClick={onAdd}
          className="flex-shrink-0 px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          + Add
        </button>
      </div>
    </header>
  )
}
