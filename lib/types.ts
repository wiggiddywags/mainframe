export type Platform =
  | 'claude'
  | 'gemini'
  | 'replit'
  | 'figma'
  | 'figma-make'
  | 'cursor'
  | 'vercel'
  | 'github'
  | 'custom'

export type ProjectStatus = 'active' | 'paused' | 'done'

export interface Project {
  id: string
  name: string
  platform: Platform
  customPlatformName?: string
  url: string
  description: string
  tags: string[]
  status: ProjectStatus
  favorite: boolean
  createdAt: string
  updatedAt: string
}

export type ProjectDraft = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>

export type SortKey = 'updatedAt' | 'createdAt' | 'name' | 'favorite'

export interface Filters {
  search: string
  platform: Platform | 'all'
  status: ProjectStatus | 'all'
  favoritesOnly: boolean
}
