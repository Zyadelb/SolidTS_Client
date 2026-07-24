import { getAllCategories } from '../store/categoryStore'
import CategoryCard from '../components/categories/CategoryCard'
import CategoryRow from '../components/categories/CategoryRow'
import styles from './Categories.module.css'

export default function Categories() {
  const categoriesAccessor = getAllCategories()
  const categories = () => categoriesAccessor()

  const subscribed = () => categories().filter(c => c.isSubscribed)

  return (
    <div class={styles.page}>
      <div class={styles.container}>
        {subscribed().length > 0 && (
          <section class={styles.section}>
            <h2 class={styles.sectionTitle}>Your categories</h2>
            <div class={styles.grid}>
              {subscribed().map(category => (
                <CategoryCard category={category} />
              ))}
            </div>
          </section>
        )}

        <section class={styles.section}>
          <h2 class={styles.sectionTitle}>All categories</h2>
          <div class={styles.list}>
            {categories().map(category => (
              <CategoryRow category={category} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}