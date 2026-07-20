import { useNavigate } from '@solidjs/router'
import type { Category } from '../../types'
import CategoryIcon from '../ui/CategoryIcon'
import styles from './CategoryCard.module.css'

interface CategoryCardProps {
  category: Category
  onSelect?: (category: Category) => void
}

export default function CategoryCard(props: CategoryCardProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (props.onSelect) {
      props.onSelect(props.category)
    } else {
      navigate(`/category/${props.category.id}`)
    }
  }

  return (
    <button class={styles.card} onClick={handleClick}>
      <CategoryIcon icon={props.category.icon} />
      <div class={styles.name}>{props.category.name}</div>
    </button>
  )
}