import { A } from '@solidjs/router'
import type { Category, Subcategory } from '../../types'
import styles from './CategoryTag.module.css'

interface CategoryTagProps {
  category: Category
  subcategory?: Subcategory
}

export default function CategoryTag(props: CategoryTagProps) {
  return (
    <span class={styles.pill}>
      <A href={`/category/${props.category.id}`} class={styles.link}>
        {props.category.name}
      </A>
      {props.subcategory && (
        <>
          <span class={styles.separator}>/</span>
          <A href={`/subcategory/${props.subcategory.id}`} class={styles.link}>
            {props.subcategory.name}
          </A>
        </>
      )}
    </span>
  )
}