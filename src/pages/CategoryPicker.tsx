import { createSignal } from 'solid-js'
import { useParams, useLocation, useNavigate } from '@solidjs/router'
import type { Category, Subcategory, Categorization, CategoryPick } from '../types'
import { getDraft, updateDraftFieldNow } from '../store/draftStore'
import CategoryCard from '../components/categories/CategoryCard'
import CategoryRow from '../components/categories/CategoryRow'
import styles from './CategoryPicker.module.css'

const MOCK_CATEGORIES: Category[] = [
  {
    id: 'c1',
    name: 'Philosophy',
    icon: 'landmark',
    subscriberCount: 1200,
    isSubscribed: true,
    subcategories: [
      { id: 's1', categoryId: 'c1', name: 'Political Philosophy', subscriberCount: 340 },
      { id: 's5', categoryId: 'c1', name: 'Ethics', subscriberCount: 480 },
    ],
  },
  {
    id: 'c2',
    name: 'History',
    icon: 'book',
    subscriberCount: 2400,
    isSubscribed: false,
    subcategories: [
      { id: 's2', categoryId: 'c2', name: 'Islamic History', subscriberCount: 560 },
    ],
  },
]

export default function CategoryPicker() {
  const params = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const draftId = () => params.draftId!
  const draftAccessor = getDraft(draftId())
  const draft = () => draftAccessor()

  const returnPath = () => location.pathname.replace('/categories', '')
  const subscribed = () => MOCK_CATEGORIES.filter(c => c.isSubscribed)

  const [error, setError] = createSignal('')

  const selectCategory = (category: Category) => {
    const d = draft()
    if (!d) return

    const current = d.categorization ?? []

    if (current.some(p => p.category.id === category.id)) {
      // this category is already represented, with or without a subcategory — do nothing
      navigate(returnPath())
      return
    }

    if (current.length >= 2) {
      setError('You can only select up to 2 picks total.')
      return
    }

    const next = [...current, { category }] as Categorization
    updateDraftFieldNow(draftId(), 'categorization', next)
    navigate(returnPath())
  }

  const selectSubcategory = (subcategory: Subcategory) => {
    const d = draft()
    if (!d) return

    const current = d.categorization ?? []
    const existingPickIndex = current.findIndex(p => p.category.id === subcategory.categoryId)

    if (existingPickIndex !== -1) {
      const existingPick = current[existingPickIndex]

      if (existingPick.subcategory?.id === subcategory.id) {
        // exact pick already exists
        navigate(returnPath())
        return
      }

      if (!existingPick.subcategory) {
        // bare category pick exists — upgrade it in place to carry this subcategory
        const updated = [...current] as CategoryPick[]
        updated[existingPickIndex] = { category: existingPick.category, subcategory }
        updateDraftFieldNow(draftId(), 'categorization', updated as Categorization)
        navigate(returnPath())
        return
      }

      // this category already has a different subcategory attached — add as a new pick if room
      if (current.length >= 2) {
        setError('You can only select up to 2 picks total.')
        return
      }
      const next = [...current, { category: existingPick.category, subcategory }] as Categorization
      updateDraftFieldNow(draftId(), 'categorization', next)
      navigate(returnPath())
      return
    }

    // brand new category being introduced via this subcategory
    if (current.length >= 2) {
      setError('You can only select up to 2 picks total.')
      return
    }
    const parentCategory = MOCK_CATEGORIES.find(c => c.id === subcategory.categoryId)
    if (!parentCategory) {
      setError('Could not load the parent category for this subcategory.')
      return
    }
    const next = [...current, { category: parentCategory, subcategory }] as Categorization
    updateDraftFieldNow(draftId(), 'categorization', next)
    navigate(returnPath())
  }

  return (
    <div class={styles.page}>
      <div class={styles.container}>
        {error() && <p class={styles.error}>{error()}</p>}

        {subscribed().length > 0 && (
          <section class={styles.section}>
            <h2 class={styles.sectionTitle}>Your categories</h2>
            <div class={styles.grid}>
              {subscribed().map(category => (
                <CategoryCard category={category} onSelect={selectCategory} />
              ))}
            </div>
          </section>
        )}

        <section class={styles.section}>
          <h2 class={styles.sectionTitle}>All categories</h2>
          <div class={styles.list}>
            {MOCK_CATEGORIES.map(category => (
              <CategoryRow
                category={category}
                onSelectCategory={selectCategory}
                onSelectSubcategory={selectSubcategory}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}