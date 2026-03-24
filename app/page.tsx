'use client'

import { useState } from 'react'
import { useProjects } from '@/lib/useProjects'
import { TopBar } from '@/components/TopBar'
import { FilterBar } from '@/components/FilterBar'
import { ProjectGrid } from '@/components/ProjectGrid'
import { ProjectModal } from '@/components/ProjectModal'
import type { Project } from '@/lib/types'

type ModalState = Project | 'new' | null

export default function Page() {
  const store = useProjects()
  const [modal, setModal] = useState<ModalState>(null)

  const hasFilters =
    store.filters.search !== '' ||
    store.filters.platform !== 'all' ||
    store.filters.status !== 'all' ||
    store.filters.favoritesOnly

  function clearFilters() {
    store.setFilters({ search: '', platform: 'all', status: 'all', favoritesOnly: false })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        search={store.filters.search}
        onSearch={s => store.setFilters({ search: s })}
        sort={store.sort}
        onSort={store.setSort}
        onAdd={() => setModal('new')}
        totalCount={store.allProjects.length}
      />
      <FilterBar
        filters={store.filters}
        allProjects={store.allProjects}
        onFilter={store.setFilters}
      />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <ProjectGrid
          projects={store.projects}
          hasFilters={hasFilters}
          onEdit={p => setModal(p)}
          onDelete={store.deleteProject}
          onToggleFavorite={store.toggleFavorite}
          onClearFilters={clearFilters}
          onAdd={() => setModal('new')}
        />
      </main>

      {modal !== null && (
        <ProjectModal
          project={modal === 'new' ? null : modal}
          onSave={draft => {
            if (modal === 'new') store.addProject(draft)
            else store.updateProject((modal as Project).id, draft)
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
