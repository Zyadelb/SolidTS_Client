import { createSignal, Show } from 'solid-js'
import { useParams, useNavigate } from '@solidjs/router'
import type { Language, ShelfSummary, CategoryPick } from '../types'
import {
  getDraft,
  isDraftLoading,
  getDraftError,
  isDraftDirty,
  isDraftSaving,
  updateDraftFieldNow,
  updateDraftFieldDebounced,
} from '../store/draftStore'
import DraftNotFound from '../components/create/DraftNotFound'
import LanguagePicker from '../components/create/LanguagePicker'
import ShelfPicker from '../components/create/ShelfPicker'
import CategoryPill from '../components/create/CategoryPill'
import styles from './AnchorCreate.module.css'

const MOCK_LANGUAGES: Language[] = [
  { id: '1', code: 'en', name: 'English' },
  { id: '2', code: 'ar', name: 'Arabic' },
  { id: '3', code: 'de', name: 'German' },
]

const MOCK_PREFERRED: Language[] = [
  { id: '1', code: 'en', name: 'English' },
  { id: '2', code: 'ar', name: 'Arabic' },
]

const MOCK_SHELVES: ShelfSummary[] = []

const MIN_WORDS = 200

export default function AnchorCreate() {
  const params = useParams()
  const navigate = useNavigate()

  const draftId = () => params.draftId!
  const draftAccessor = getDraft(draftId())
  const draft = () => draftAccessor()
  const loading = () => isDraftLoading(draftId())()
  const draftError = () => getDraftError(draftId())()
  const dirty = () => isDraftDirty(draftId())()
  const saving = () => isDraftSaving(draftId())()

  const [error, setError] = createSignal('')
  const [pendingShelfChange, setPendingShelfChange] = createSignal<ShelfSummary | undefined>(undefined)

  const wordCount = () => (draft()?.content ?? '').trim().split(/\s+/).filter(Boolean).length
  

  const removeCategory = (categoryId: string) => {
    const d = draft()
    if (!d?.categorization) return

    const remaining = d.categorization.filter(p => p.category.id !== categoryId)

    if (remaining.length === 0) {
      updateDraftFieldNow(draftId(), 'categorization', undefined)
    } else {
      updateDraftFieldNow(draftId(), 'categorization', remaining as [CategoryPick] | [CategoryPick, CategoryPick])
    }
  }

  const removeSubcategory = (subcategoryId: string) => {
    const d = draft()
    if (!d?.categorization) return

    const remaining = d.categorization.filter(p => p.subcategory?.id !== subcategoryId)

    if (remaining.length === 0) {
      updateDraftFieldNow(draftId(), 'categorization', undefined)
    } else {
      updateDraftFieldNow(draftId(), 'categorization', remaining as [CategoryPick] | [CategoryPick, CategoryPick])
    }
  }

  const handleShelfChange = (id: string | undefined) => {
    const d = draft()
    if (!d) return
    if (!id) {
      updateDraftFieldNow(draftId(), 'shelfId', undefined)
      return
    }
    const shelf = MOCK_SHELVES.find(s => s.id === id)
    const hasExistingSelection = !!d.categorization && d.categorization.length > 0
    if (shelf && hasExistingSelection) {
      setPendingShelfChange(shelf)
      return
    }
    if (shelf) applyShelfCategorization(shelf)
  }

  const applyShelfCategorization = (shelf: ShelfSummary) => {
    updateDraftFieldNow(draftId(), 'categorization', shelf.categorization)
    updateDraftFieldNow(draftId(), 'shelfId', shelf.id)
    setPendingShelfChange(undefined)
  }

  const goToPicker = () => {
    navigate(`/create/anchor/${draftId()}/categories`)
  }

  const publish = () => {
    const d = draft()
    if (!d) return
    if (wordCount() < MIN_WORDS) {
      setError(`Minimum ${MIN_WORDS} words required. You have ${wordCount()}.`)
      return
    }
    if (!d.categorization) {
      setError('Select at least one category.')
      return
    }
    if (!d.title.trim()) {
      setError('A title is required.')
      return
    }
    setError('')
    console.log('Publishing...')
  }

  

  return (
    <Show when={!draftError()} fallback={<DraftNotFound />}>
      <Show when={draft()}>
        {(d) => (
          <div class={styles.page}>
            <div class={styles.container}>
              <div class={styles.headerRow}>
                <h1 class={styles.pageTitle}>New anchor</h1>
                <span class={styles.saveStatus}>
                  {saving() ? 'Saving...' : dirty() ? 'Unsaved changes' : 'Saved'}
                </span>
              </div>

              {error() && <p class={styles.error}>{error()}</p>}

              <input
                class={styles.titleInput}
                type="text"
                value={d().title}
                onInput={(e) => updateDraftFieldDebounced(draftId(), 'title', e.target.value)}
                placeholder="Title"
              />

              <div class={styles.field}>
                <label class={styles.label}>Content</label>
                <span class={styles.wordCount}>
                  {wordCount()} / {MIN_WORDS} words
                </span>
                <textarea
                  class={styles.contentArea}
                  value={d().content}
                  onInput={(e) => updateDraftFieldDebounced(draftId(), 'content', e.target.value)}
                  placeholder="Write your anchor..."
                  rows={12}
                />
              </div>

              <LanguagePicker
                languages={MOCK_LANGUAGES}
                preferredLanguages={MOCK_PREFERRED}
                selected={d().language}
                onChange={(lang) => updateDraftFieldNow(draftId(), 'language', lang)}
              />

              <ShelfPicker
                shelves={MOCK_SHELVES}
                selectedShelfId={d().shelfId}
                onChange={handleShelfChange}
              />

              <Show when={pendingShelfChange()}>
                {(pending) => (
                  <div class={styles.confirmBox}>
                    <p class={styles.confirmText}>
                      Attaching to "{pending().title}" will replace your current category selection with the shelf's categories. Continue?
                    </p>
                    <div class={styles.confirmActions}>
                      <button class={styles.confirmButton} onClick={() => applyShelfCategorization(pending())}>
                        Replace
                      </button>
                      <button class={styles.cancelButton} onClick={() => setPendingShelfChange(undefined)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </Show>

              <div class={styles.field}>
                <label class={styles.label}>Categories</label>
                <div class={styles.pills}>
                  {(d().categorization ?? []).map(pick => (
                    <CategoryPill
                      category={pick.category}
                      subcategory={pick.subcategory}
                      onRemove={() => pick.subcategory ? removeSubcategory(pick.subcategory.id) : removeCategory(pick.category.id)}
                    />
                  ))}
                </div>
                <button class={styles.selectButton} onClick={goToPicker}>
                  Select category / subcategory
                </button>
              </div>

              <label class={styles.toggleRow}>
                <input
                  type="checkbox"
                  checked={d().searchable}
                  onChange={(e) => updateDraftFieldNow(draftId(), 'searchable', e.target.checked)}
                />
                <span>Allow this anchor to appear in search engines</span>
              </label>

              <div class={styles.footer}>
                <button class={styles.publishButton} onClick={publish}>
                  Publish
                </button>
              </div>
            </div>
          </div>
        )}
      </Show>
    </Show>
  )
}