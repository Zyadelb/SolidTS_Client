import { createSignal } from 'solid-js'
import type { Category } from '../types'
import CategoryCard from '../components/categories/CategoryCard'
import CategoryRow from '../components/categories/CategoryRow'
import styles from './Categories.module.css'

const MOCK_CATEGORIES: Category[] = [
  {
    id: 'c1',
    name: 'Philosophy',
    icon: 'landmark',
    subscriberCount: 1200,
    isSubscribed: true,
    subcategories: [
      { id: 's1', categoryId: 'c1', name: 'Political Philosophy', subscriberCount: 340, subscriptionState: 'inherited', parentCategoryName: 'Philosophy' },
      { id: 's4', categoryId: 'c1', name: 'Philosophy of Mind', subscriberCount: 210, subscriptionState: 'excluded', parentCategoryName: 'Philosophy' },
      { id: 's5', categoryId: 'c1', name: 'Ethics', subscriberCount: 480, subscriptionState: 'inherited', parentCategoryName: 'Philosophy' },
    ],
  },
  {
    id: 'c2',
    name: 'History',
    icon: 'book',
    subscriberCount: 2400,
    isSubscribed: false,
    subcategories: [
      { id: 's2', categoryId: 'c2', name: 'Islamic History', subscriberCount: 560, subscriptionState: 'direct' },
      { id: 's6', categoryId: 'c2', name: 'Ancient History', subscriberCount: 890 },
    ],
  },
  {
    id: 'c4',
    name: 'Physics',
    icon: 'flask',
    subscriberCount: 3100,
    isSubscribed: true,
    subcategories: [
      { id: 's3', categoryId: 'c4', name: 'Quantum Mechanics', subscriberCount: 890 },
    ],
  },
]

export default function Categories() {
  const [categories] = createSignal<Category[]>(MOCK_CATEGORIES)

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