'use client'

import { useState, useEffect, useRef } from 'react'
import type { Project, ProjectDraft, Platform, ProjectStatus } from '@/lib/types'
import { PLATFORMS } from '@/lib/platforms'

interface Props {
  project: Project | null  // null = add mode, Project = edit mode
  onSave: (draft: ProjectDraft) => void
  onClose: () => void
}

const STATUSES: ProjectStatus[] = ['active', 'paused', 'done']

const DEFAULT_DRAFT: ProjectDraft = {
  name: '',
  platform: 'claude',
  customPlatformName: '',
  url: '',
  description: '',
  tags: [],
  status: 'active',
  favorite: false,
}

export function ProjectModal({ project, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<ProjectDraft>(project ?? DEFAULT_DRAFT)
  const [tagInput, setTagInput] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function set<K extends keyof ProjectDraft>(key: K, value: ProjectDraft[K]) {
    setDraft(prev => ({ ...prev, [key]: value }))
  }

  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const val = tagInput.trim().replace(/,$/, '')
      if (val && !draft.tags.includes(val)) {
        set('tags', [...draft.tags, val])
      }
      setTagInput('')
    }
    if (e.key === 'Backspace' && tagInput === '' && draft.tags.length > 0) {
      set('tags', draft.tags.slice(0, -1))
    }
  }

  function removeTag(tag: string) {
    set('tags', draft.tags.filter(t => t !== tag))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.name.trim()) return
    onSave({ ...draft, name: draft.name.trim() })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-semibold text-slate-900">
            {project ? 'Edit Project' : 'Add Project'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 transition-colors text-lg leading-none"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name <span className="text-red-500">*</span></label>
            <input
              ref={nameRef}
              type="text"
              value={draft.name}
              onChange={e => set('name', e.target.value)}
              placeholder="Project name"
              required
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
            />
          </div>

          {/* Platform */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Platform</label>
            <select
              value={draft.platform}
              onChange={e => set('platform', e.target.value as Platform)}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
            >
              {PLATFORMS.map(p => (
                <option key={p.id} value={p.id}>{p.icon} {p.label}</option>
              ))}
            </select>
            {draft.platform === 'custom' && (
              <input
                type="text"
                value={draft.customPlatformName ?? ''}
                onChange={e => set('customPlatformName', e.target.value)}
                placeholder="Custom platform name"
                className="mt-2 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
              />
            )}
          </div>

          {/* URL */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">URL</label>
            <input
              type="url"
              value={draft.url}
              onChange={e => set('url', e.target.value)}
              placeholder="https://…"
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
            <div className="flex gap-3">
              {STATUSES.map(s => (
                <label key={s} className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value={s}
                    checked={draft.status === s}
                    onChange={() => set('status', s)}
                    className="accent-indigo-600"
                  />
                  <span className="text-sm capitalize text-slate-700">{s}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea
              value={draft.description}
              onChange={e => set('description', e.target.value)}
              placeholder="What's this project about?"
              rows={3}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tags</label>
            <div className="flex flex-wrap gap-1.5 items-center border border-slate-200 rounded-lg px-3 py-2 min-h-[40px] focus-within:ring-2 focus-within:ring-indigo-300 focus-within:border-indigo-300 transition">
              {draft.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="text-slate-400 hover:text-slate-700 leading-none">✕</button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder={draft.tags.length === 0 ? 'Add tags (Enter or comma)' : ''}
                className="flex-1 min-w-20 text-sm outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Favorite */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.favorite}
              onChange={e => set('favorite', e.target.checked)}
              className="accent-amber-500 w-4 h-4"
            />
            <span className="text-sm text-slate-700">Mark as favorite ★</span>
          </label>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {project ? 'Save' : 'Add Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
