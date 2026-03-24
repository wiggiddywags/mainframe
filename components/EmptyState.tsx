'use client'

interface Props {
  hasFilters: boolean
  onClearFilters: () => void
  onAdd: () => void
}

export function EmptyState({ hasFilters, onClearFilters, onAdd }: Props) {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-slate-600 font-medium">No projects match your filters.</p>
        <button
          onClick={onClearFilters}
          className="mt-3 text-sm text-indigo-600 hover:text-indigo-800 underline"
        >
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-5xl mb-4">◈</div>
      <p className="text-slate-700 font-semibold text-lg">No projects yet.</p>
      <p className="text-slate-500 text-sm mt-1">Add your first project to get started.</p>
      <button
        onClick={onAdd}
        className="mt-5 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
      >
        + Add Project
      </button>
    </div>
  )
}
