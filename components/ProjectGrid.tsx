'use client'

import type { Project } from '@/lib/types'
import { ProjectCard } from './ProjectCard'
import { EmptyState } from './EmptyState'

interface Props {
  projects: Project[]
  hasFilters: boolean
  onEdit: (p: Project) => void
  onDelete: (id: string) => void
  onToggleFavorite: (id: string) => void
  onClearFilters: () => void
  onAdd: () => void
}

export function ProjectGrid({ projects, hasFilters, onEdit, onDelete, onToggleFavorite, onClearFilters, onAdd }: Props) {
  if (projects.length === 0) {
    return <EmptyState hasFilters={hasFilters} onClearFilters={onClearFilters} onAdd={onAdd} />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {projects.map(p => (
        <ProjectCard
          key={p.id}
          project={p}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
