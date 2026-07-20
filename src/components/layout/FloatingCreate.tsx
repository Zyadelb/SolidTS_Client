import { createSignal } from 'solid-js'
import { useNavigate } from '@solidjs/router'
import { createNewDraft } from '../../store/draftStore'
import type { Draft } from '../../types'
import styles from './FloatingCreate.module.css'

export default function FloatingCreate() {
  const [expanded, setExpanded] = createSignal(false)
  const navigate = useNavigate()

  const createAnchor = () => {
    setExpanded(false)

    // TODO: replace with real API call to check tier limit and get a server-issued ID
    const newDraft: Draft = {
      id: crypto.randomUUID(),
      title: '',
      content: '',
      language: { id: '1', code: 'en', name: 'English' },
      shelfId: undefined,
      categorization: { categories: [] as any, subcategories: [] },
      searchable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    createNewDraft(newDraft)
    navigate(`/create/anchor/${newDraft.id}`)
  }

  const createShelf = () => {
    setExpanded(false)
    // TODO: replace with real API call
    navigate('/create/shelf/mock-shelf-id')
  }

  const shelfStyle = () => expanded()
  ? 'transform: translate(-1rem, -5rem); opacity: 1; pointer-events: auto;'
  : 'transform: translate(0, 0); opacity: 0; pointer-events: none;'
  

const anchorStyle = () => expanded()
  ? 'transform: translate(-4.5rem, -3rem); opacity: 1; pointer-events: auto;'
  : 'transform: translate(0, 0); opacity: 0; pointer-events: none;'

  return (
    <div class={styles.container}>
      <button class={styles.option} style={shelfStyle()} onClick={createShelf}>
        Shelf
      </button>
      <button class={styles.option} style={anchorStyle()} onClick={createAnchor}>
        Anchor
      </button>
      <button
        class={`${styles.main} ${expanded() ? styles.mainExpanded : ''}`}
        onClick={() => setExpanded(!expanded())}
        aria-label="Create"
      >
        +
      </button>
    </div>
  )
}