'use client'

import type { Project } from '@/lib/types'
import { getPlatform } from '@/lib/platforms'

interface Props {
  project: Project
  onEdit: (p: Project) => void
  onDelete: (id: string) => void
  onToggleFavorite: (id: string) => void
}

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  paused: 'bg-amber-100 text-amber-700',
  done:   'bg-slate-100 text-slate-600',
}

export function ProjectCard({ project, onEdit, onDelete, onToggleFavorite }: Props) {
  const platform = getPlatform(project.platform)
  const displayName = project.platform === 'custom' && project.customPlatformName
    ? project.customPlatformName
    : platform.label

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    if (confirm(`Delete "${project.name}"?`)) onDelete(project.id)
  }

  function handleEdit(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit(project)
  }

  function handleStar(e: React.MouseEvent) {
    e.stopPropagation()
    onToggleFavorite(project.id)
  }

  return (
    <div className="relative bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden group flex flex-col">
      {/* Platform color strip */}
      <div className="h-1 w-full flex-shrink-0" style={{ backgroundColor: platform.color }} />

      <div className="p-4 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-base leading-none" style={{ color: platform.color }}>{platform.icon}</span>
            <span className="text-xs font-medium text-slate-500 truncate">{displayName}</span>
            <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ml-1 ${STATUS_STYLES[project.status]}`}>
              {project.status}
            </span>
          </div>
          {/* Action buttons — visible on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button
              onClick={handleStar}
              title={project.favorite ? 'Unfavorite' : 'Favorite'}
              className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-amber-500 transition-colors"
            >
              {project.favorite ? '★' : '☆'}
            </button>
            <button
              onClick={handleEdit}
              title="Edit"
              className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors text-sm"
            >
              ✎
            </button>
            <button
              onClick={handleDelete}
              title="Delete"
              className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-red-500 transition-colors text-sm"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Name */}
        <h3 className="mt-3 font-semibold text-slate-900 leading-snug">{project.name}</h3>

        {/* Description */}
        {project.description && (
          <p className="mt-1 text-sm text-slate-500 line-clamp-2 flex-1">{project.description}</p>
        )}

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {project.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full">{tag}</span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          {project.favorite && (
            <span className="text-amber-400 text-sm" title="Favorite">★</span>
          )}
          <div className="ml-auto">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
                onClick={e => e.stopPropagation()}
              >
                Open ↗
              </a>
            ) : (
              <span className="text-xs text-slate-400">No URL</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
