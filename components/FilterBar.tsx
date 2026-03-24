'use client'

import type { Project, Filters, Platform, ProjectStatus } from '@/lib/types'
import { PLATFORMS, getPlatform } from '@/lib/platforms'

interface Props {
  filters: Filters
  allProjects: Project[]
  onFilter: (f: Partial<Filters>) => void
}

const STATUS_OPTIONS: { value: ProjectStatus | 'all'; label: string }[] = [
  { value: 'all',    label: 'All status' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'done',   label: 'Done' },
]

const chipClass = (active: boolean) =>
  `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors border whitespace-nowrap ${
    active
      ? 'bg-slate-800 text-white border-slate-800'
      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
  }`

export function FilterBar({ filters, allProjects, onFilter }: Props) {
  const activePlatforms = PLATFORMS.filter(p => allProjects.some(proj => proj.platform === p.id))
  const platformCount = (id: string) => allProjects.filter(p => p.platform === id).length

  return (
    <div className="border-b border-slate-200 bg-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center">

        {/* All chip */}
        <button
          onClick={() => onFilter({ platform: 'all' })}
          className={chipClass(filters.platform === 'all')}
        >
          All <span className="text-xs opacity-60">{allProjects.length}</span>
        </button>

        {/* Platform chips */}
        {activePlatforms.map(p => {
          const active = filters.platform === p.id
          const platform = getPlatform(p.id)
          return (
            <button
              key={p.id}
              onClick={() => onFilter({ platform: active ? 'all' : p.id as Platform })}
              className={chipClass(active)}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: active ? 'white' : platform.color }}
              />
              {platform.label}
              <span className="text-xs opacity-60">{platformCount(p.id)}</span>
            </button>
          )
        })}

        {activePlatforms.length > 0 && <div className="w-px h-5 bg-slate-200 mx-1" />}

        {/* Status filter */}
        <select
          value={filters.status}
          onChange={e => onFilter({ status: e.target.value as ProjectStatus | 'all' })}
          className="text-sm border border-slate-200 rounded-full px-3 py-1.5 bg-white text-slate-600 hover:border-slate-400 transition-colors appearance-none cursor-pointer"
        >
          {STATUS_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Favorites toggle */}
        <button
          onClick={() => onFilter({ favoritesOnly: !filters.favoritesOnly })}
          className={chipClass(filters.favoritesOnly)}
        >
          ★ Favorites
        </button>
      </div>
    </div>
  )
}
