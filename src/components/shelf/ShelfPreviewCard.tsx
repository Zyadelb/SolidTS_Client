import { useNavigate } from '@solidjs/router'
import type { ShelfSummary } from '../../types'
import Byline from '../ui/Byline'
import CategoryTag from '../ui/CategoryTag'
import styles from './ShelfPreviewCard.module.css'

interface ShelfPreviewCardProps {
  shelf: ShelfSummary
  variant?: 'list' | 'carousel'
}

export default function ShelfPreviewCard(props: ShelfPreviewCardProps) {
  const navigate = useNavigate()
  const variant = () => props.variant ?? 'list'

  return (
    <article class={styles.card} data-variant={variant()}>
      <div class={styles.header}>
        <Byline user={props.shelf.author} date={props.shelf.createdAt} />
        <div class={styles.categorySection}>
          {props.shelf.categorization.map(pick => (
            <CategoryTag category={pick.category} subcategory={pick.subcategory} />
          ))}
        </div>
      </div>

      <button class={styles.contentButton} onClick={() => navigate(`/shelf/${props.shelf.id}`)}>
        <h2 class={styles.title}>{props.shelf.title}</h2>
        <p class={styles.description}>{props.shelf.description}</p>
      </button>

      <div class={styles.footer}>
        <span class={styles.anchorCount}>
          {props.shelf.anchorCount} {props.shelf.anchorCount === 1 ? 'anchor' : 'anchors'}
        </span>
        <button class={styles.readMore} onClick={() => navigate(`/shelf/${props.shelf.id}`)}>
          View shelf
        </button>
      </div>
    </article>
  )
}