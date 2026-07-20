import { A, useNavigate } from '@solidjs/router'
import type { ShelfSummary, Category, Subcategory, Categorization } from '../../types'
import Avatar from '../ui/Avatar'
import styles from './ShelfCard.module.css'
import CategoryTag from '../ui/CategoryTag'
import { formatDate } from '../../utils/date'

interface ShelfCardProps {
  shelf: ShelfSummary
}

export default function ShelfCard(props: ShelfCardProps) {
  const navigate = useNavigate()

  const pills = () => buildPills(props.shelf.categorization)

  return (
    <article class={styles.card}>
      <div class={styles.header}>
        <div class={styles.authorSection}>
          <A href={`/user/${props.shelf.author.username}`} class={styles.authorLink}>
            <Avatar user={props.shelf.author} size="sm" />
            <div class={styles.authorInfo}>
              <span class={styles.fullname}>{props.shelf.author.fullname}</span>
              <span class={styles.date}>
                {formatDate(props.shelf.createdAt)}
              </span>
            </div>
          </A>
        </div>
        <div class={styles.categorySection}>
          {pills().map(pill => (
            <CategoryTag category={pill.category} subcategory={pill.subcategory} />
          ))}
        </div>
      </div>

      <button
        class={styles.contentButton}
        onClick={() => navigate(`/shelf/${props.shelf.id}`)}
      >
        <h2 class={styles.title}>
          {props.shelf.title}
        </h2>
        <p class={styles.description}>{props.shelf.description}</p>
      </button>

      <div class={styles.footer}>
        <span class={styles.anchorCount}>
          {props.shelf.anchorCount} {props.shelf.anchorCount === 1 ? 'anchor' : 'anchors'}
        </span>
        <button
          class={styles.readMore}
          onClick={() => navigate(`/shelf/${props.shelf.id}`)}
        >
          View shelf
        </button>
      </div>
    </article>
  )
}

function buildPills(categorization: Categorization): { category: Category; subcategory?: Subcategory }[] {
  const { categories, subcategories } = categorization
  const result: { category: Category; subcategory?: Subcategory }[] = []

  subcategories.forEach(sub => {
    const parent = categories.find(c => c.id === sub.categoryId)
    if (parent) result.push({ category: parent, subcategory: sub })
  })

  categories.forEach(cat => {
    const hasSubcategory = subcategories.some(s => s.categoryId === cat.id)
    if (!hasSubcategory) result.push({ category: cat })
  })

  return result
}

