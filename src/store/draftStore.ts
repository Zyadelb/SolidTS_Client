import { createStore } from 'solid-js/store'
import type { Draft } from '../types'

interface DraftStoreState {
  drafts: Record<string, Draft>
  loading: Record<string, boolean>
  errors: Record<string, string | undefined>
  dirty: Record<string, boolean>
  saving: Record<string, boolean>
}

const [store, setStore] = createStore<DraftStoreState>({
  drafts: {},
  loading: {},
  errors: {},
  dirty: {},
  saving: {},
})

const IDLE_SAVE_MS = 3000

// TODO: replace with real API call
async function fetchDraftFromApi(draftId: string): Promise<Draft | null> {
  const saved = localStorage.getItem(`draft:${draftId}`)
  if (saved) return JSON.parse(saved) as Draft
  return null
}

// TODO: replace with real API call
async function persistDraftToApi(draft: Draft): Promise<void> {
  localStorage.setItem(`draft:${draft.id}`, JSON.stringify(draft))
}

export function getDraft(draftId: string) {
  if (!store.drafts[draftId] && !store.loading[draftId]) {
    loadDraft(draftId)
  }
  return () => store.drafts[draftId]
}

export function isDraftLoading(draftId: string) {
  return () => store.loading[draftId] ?? false
}

export function getDraftError(draftId: string) {
  return () => store.errors[draftId]
}

export function isDraftDirty(draftId: string) {
  return () => store.dirty[draftId] ?? false
}

export function isDraftSaving(draftId: string) {
  return () => store.saving[draftId] ?? false
}

async function loadDraft(draftId: string) {
  setStore('loading', draftId, true)
  setStore('errors', draftId, undefined)

  try {
    const draft = await fetchDraftFromApi(draftId)
    if (draft) {
      setStore('drafts', draftId, draft)
    } else {
      setStore('errors', draftId, 'not_found')
    }
  } catch {
    setStore('errors', draftId, 'fetch_failed')
  } finally {
    setStore('loading', draftId, false)
  }
}

async function saveNow(draftId: string) {
  const draft = store.drafts[draftId]
  if (!draft) return

  setStore('saving', draftId, true)
  try {
    await persistDraftToApi(draft)
    setStore('dirty', draftId, false)
  } finally {
    setStore('saving', draftId, false)
  }
}

// structural fields: save immediately, no debounce
export function updateDraftFieldNow<K extends keyof Draft>(
  draftId: string,
  field: K,
  value: Draft[K]
) {
  setStore('drafts', draftId, field, value)
  saveNow(draftId)
}

// content fields: mark dirty, debounce the actual save
let idleTimers: Record<string, ReturnType<typeof setTimeout>> = {}

export function updateDraftFieldDebounced<K extends keyof Draft>(
  draftId: string,
  field: K,
  value: Draft[K]
) {
  setStore('drafts', draftId, field, value)
  setStore('dirty', draftId, true)

  clearTimeout(idleTimers[draftId])
  idleTimers[draftId] = setTimeout(() => saveNow(draftId), IDLE_SAVE_MS)
}

export function createNewDraft(draft: Draft) {
  setStore('drafts', draft.id, draft)
  // initial save fires immediately on creation
  saveNow(draft.id)
}