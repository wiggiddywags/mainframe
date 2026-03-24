import type { Platform } from './types'

export interface PlatformConfig {
  id: Platform
  label: string
  color: string
  bgColor: string
  icon: string
}

export const PLATFORMS: PlatformConfig[] = [
  { id: 'claude',     label: 'Claude',      color: '#D97706', bgColor: '#FEF3C7', icon: '⬟' },
  { id: 'gemini',     label: 'Gemini',      color: '#2563EB', bgColor: '#DBEAFE', icon: '✦' },
  { id: 'replit',     label: 'Replit',      color: '#F97316', bgColor: '#FFEDD5', icon: '▶' },
  { id: 'figma',      label: 'Figma',       color: '#A855F7', bgColor: '#F3E8FF', icon: '◈' },
  { id: 'figma-make', label: 'Figma Make',  color: '#EC4899', bgColor: '#FCE7F3', icon: '◇' },
  { id: 'cursor',     label: 'Cursor',      color: '#6366F1', bgColor: '#E0E7FF', icon: '▮' },
  { id: 'vercel',     label: 'Vercel',      color: '#0F172A', bgColor: '#F1F5F9', icon: '▲' },
  { id: 'github',     label: 'GitHub',      color: '#374151', bgColor: '#F3F4F6', icon: '⌥' },
  { id: 'custom',     label: 'Custom',      color: '#64748B', bgColor: '#F8FAFC', icon: '◉' },
]

export function getPlatform(id: string): PlatformConfig {
  return PLATFORMS.find(p => p.id === id) ?? PLATFORMS[PLATFORMS.length - 1]
}
