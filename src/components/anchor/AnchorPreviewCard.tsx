import { A, useNavigate } from '@solidjs/router'
import type { AnchorSummary } from '../../types'
import Byline from '../ui/Byline'
import CategoryTag from '../ui/CategoryTag'
import styles from './AnchorPreviewCard.module.css'

interface AnchorPreviewCardProps {
  anchor: AnchorSummary
  variant?: 'list' | 'carousel'
}

const PREVIEW_LENGTH = 120

export default function AnchorPreviewCard(props: AnchorPreviewCardProps) {
  const navigate = useNavigate()
  const variant = () => props.variant ?? 'list'

  const preview = () => {
    const words = props.anchor.content.split(/\s+/)
    if (words.length <= PREVIEW_LENGTH) return props.anchor.content
    return words.slice(0, PREVIEW_LENGTH).join(' ')
  }

  return (
    <article class={styles.card} data-variant={variant()}>
      <div class={styles.header}>
        <Byline user={props.anchor.author} date={props.anchor.createdAt} />
        <div class={styles.categorySection}>
          {props.anchor.categorization.map(pick => (
            <CategoryTag category={pick.category} subcategory={pick.subcategory} />
          ))}
        </div>
      </div>

      {props.anchor.shelfId && (
        <p class={styles.shelfIndicator}>
          Part of a shelf:{' '}
          <A href={`/shelf/${props.anchor.shelfId}`} class={styles.shelfnavigation}>
            {props.anchor.shelfTitle}
          </A>
        </p>
      )}

      <h2 class={styles.title}>{props.anchor.title}</h2>

      <div class={styles.contentWrapper}>
        <p class={styles.content}>{preview()}</p>
        <div class={styles.fade} />
      </div>

      <div class={styles.footer}>
        <span class={styles.remarkCount}>
          {props.anchor.remarkCount} {props.anchor.remarkCount === 1 ? 'remark' : 'remarks'}
        </span>
        <button class={styles.readMore} onClick={() => navigate(`/anchor/${props.anchor.id}`)}>
          Read more
        </button>
      </div>
    </article>
  )
}