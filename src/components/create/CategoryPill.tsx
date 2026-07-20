import type { Category, Subcategory } from '../../types'
import styles from './CategoryPill.module.css'

interface CategoryPillProps {
  category: Category
  subcategory?: Subcategory
  onRemove: () => void
}

export default function CategoryPill(props: CategoryPillProps) {
  return (
    <span class={styles.pill}>
      <span class={styles.label}>
        {props.category.name}
        {props.subcategory && ` / ${props.subcategory.name}`}
      </span>
      <button
        class={styles.remove}
        onClick={props.onRemove}
        aria-label="Remove"
      >
        ×
      </button>
    </span>
  )
}