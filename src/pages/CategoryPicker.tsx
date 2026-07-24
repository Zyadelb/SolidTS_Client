import { createSignal } from 'solid-js'
import { useParams, useLocation, useNavigate } from '@solidjs/router'
import type { Category, Subcategory, Categorization, CategoryPick } from '../types'
import { getDraft, updateDraftFieldNow } from '../store/draftStore'
import { getAllCategories } from '../store/categoryStore'
import CategoryCard from '../components/categories/CategoryCard'
import CategoryRow from '../components/categories/CategoryRow'
import styles from './CategoryPicker.module.css'

export default function CategoryPicker() {
  const params = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const draftId = () => params.draftId!
  const draftAccessor = getDraft(draftId())
  const draft = () => draftAccessor()

  const categoriesAccessor = getAllCategories()
  const categories = () => categoriesAccessor()

  const returnPath = () => location.pathname.replace('/categories', '')
  const subscribed = () => categories().filter(c => c.isSubscribed)

  const [error, setError] = createSignal('')

  const selectCategory = (category: Category) => {
    const d = draft()
    if (!d) return

    const current = d.categorization ?? []

    if (current.some(p => p.category.id === category.id)) {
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
        navigate(returnPath())
        return
      }

      if (!existingPick.subcategory) {
        const updated = [...current] as CategoryPick[]
        updated[existingPickIndex] = { category: existingPick.category, subcategory }
        updateDraftFieldNow(draftId(), 'categorization', updated as Categorization)
        navigate(returnPath())
        return
      }

      if (current.length >= 2) {
        setError('You can only select up to 2 picks total.')
        return
      }
      const next = [...current, { category: existingPick.category, subcategory }] as Categorization
      updateDraftFieldNow(draftId(), 'categorization', next)
      navigate(returnPath())
      return
    }

    if (current.length >= 2) {
      setError('You can only select up to 2 picks total.')
      return
    }
    const parentCategory = categories().find(c => c.id === subcategory.categoryId)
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
            {categories().map(category => (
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