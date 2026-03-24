'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Project, ProjectDraft, Filters, SortKey } from './types'

const STORAGE_KEY = 'mainframe:projects'

export interface UseProjectsReturn {
  projects: Project[]
  allProjects: Project[]
  filters: Filters
  sort: SortKey
  setFilters: (f: Partial<Filters>) => void
  setSort: (s: SortKey) => void
  addProject: (draft: ProjectDraft) => void
  updateProject: (id: string, draft: Partial<ProjectDraft>) => void
  deleteProject: (id: string) => void
  toggleFavorite: (id: string) => void
}

export function useProjects(): UseProjectsReturn {
  const [allProjects, setAllProjects] = useState<Project[]>([])
  const [filters, setFiltersState] = useState<Filters>({
    search: '',
    platform: 'all',
    status: 'all',
    favoritesOnly: false,
  })
  const [sort, setSort] = useState<SortKey>('updatedAt')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setAllProjects(JSON.parse(raw))
    } catch {
      // Corrupt data — start fresh
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allProjects))
  }, [allProjects])

  const setFilters = useCallback((partial: Partial<Filters>) => {
    setFiltersState(prev => ({ ...prev, ...partial }))
  }, [])

  const addProject = useCallback((draft: ProjectDraft) => {
    const now = new Date().toISOString()
    const project: Project = { ...draft, id: crypto.randomUUID(), createdAt: now, updatedAt: now }
    setAllProjects(prev => [project, ...prev])
  }, [])

  const updateProject = useCallback((id: string, draft: Partial<ProjectDraft>) => {
    setAllProjects(prev =>
      prev.map(p => p.id === id ? { ...p, ...draft, updatedAt: new Date().toISOString() } : p)
    )
  }, [])

  const deleteProject = useCallback((id: string) => {
    setAllProjects(prev => prev.filter(p => p.id !== id))
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setAllProjects(prev =>
      prev.map(p => p.id === id ? { ...p, favorite: !p.favorite, updatedAt: new Date().toISOString() } : p)
    )
  }, [])

  const projects = allProjects
    .filter(p => {
      if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.platform !== 'all' && p.platform !== filters.platform) return false
      if (filters.status !== 'all' && p.status !== filters.status) return false
      if (filters.favoritesOnly && !p.favorite) return false
      return true
    })
    .sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'favorite') return Number(b.favorite) - Number(a.favorite)
      return b[sort] > a[sort] ? 1 : -1
    })

  return { projects, allProjects, filters, sort, setFilters, setSort, addProject, updateProject, deleteProject, toggleFavorite }
}
