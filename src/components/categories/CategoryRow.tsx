import { createSignal } from 'solid-js'
import { useNavigate } from '@solidjs/router'
import type { Category, Subcategory } from '../../types'
import CategoryIcon from '../ui/CategoryIcon'
import SubcategoryRow from './SubcategoryRow'
import styles from './CategoryRow.module.css'

interface CategoryRowProps {
  category: Category
  onSelectCategory?: (category: Category) => void
  onSelectSubcategory?: (subcategory: Subcategory) => void
}

export default function CategoryRow(props: CategoryRowProps) {
  const [expanded, setExpanded] = createSignal(false)
  const navigate = useNavigate()

  const handleCategoryClick = () => {
    if (props.onSelectCategory) {
      props.onSelectCategory(props.category)
    } else {
      navigate(`/category/${props.category.id}`)
    }
  }

  return (
    <div class={styles.container}>
      <div class={styles.row}>
        <button
          class={styles.expandButton}
          onClick={() => setExpanded(!expanded())}
          aria-label={expanded() ? 'Collapse' : 'Expand'}
        >
          {expanded() ? '▼' : '›'}
        </button>

        <button
          class={styles.categoryLink}
          onClick={handleCategoryClick}
        >
          <CategoryIcon icon={props.category.icon} size="sm" />
          <span class={styles.name}>{props.category.name}</span>
        </button>
      </div>

      {expanded() && props.category.subcategories.length > 0 && (
        <div class={styles.subcategories}>
          {props.category.subcategories.map(sub => (
            <SubcategoryRow
              subcategory={sub}
              onSelect={props.onSelectSubcategory}
            />
          ))}
        </div>
      )}
    </div>
  )
}