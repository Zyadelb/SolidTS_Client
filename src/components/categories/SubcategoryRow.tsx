import { useNavigate } from '@solidjs/router'
import type { Subcategory } from '../../types'
import styles from './SubcategoryRow.module.css'

interface SubcategoryRowProps {
  subcategory: Subcategory
  onSelect?: (subcategory: Subcategory) => void
}

export default function SubcategoryRow(props: SubcategoryRowProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (props.onSelect) {
      props.onSelect(props.subcategory)
    } else {
      navigate(`/subcategory/${props.subcategory.id}`)
    }
  }

  return (
    <div class={styles.row}>
      <button
        class={styles.subcategoryLink}
        onClick={handleClick}
      >
        <span class={styles.name}>{props.subcategory.name}</span>
      </button>
    </div>
  )
}