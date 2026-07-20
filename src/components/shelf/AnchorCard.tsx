import { A, useNavigate } from '@solidjs/router'
import type { AnchorSummary } from '../../types'
import Avatar from '../ui/Avatar'
import styles from './AnchorCard.module.css'
import CategoryTag from '../ui/CategoryTag'

interface AnchorCardProps {
  anchor: AnchorSummary
}

export default function AnchorCard(props: AnchorCardProps) {
  const navigate = useNavigate()

  return (
    <article class={styles.card}>
      <div class={styles.header}>
        <div class={styles.authorSection}>
          <A href={`/user/${props.anchor.author.username}`} class={styles.authorLink}>
            <Avatar user={props.anchor.author} size="sm" />
            <div class={styles.authorInfo}>
              <span class={styles.fullname}>{props.anchor.author.fullname}</span>
              <span class={styles.date}>
                {new Date(props.anchor.createdAt).toLocaleDateString()}
              </span>
            </div>
          </A>
        </div>
        <div class={styles.categorySection}>
          {props.anchor.categorization.map(pick => (
            <CategoryTag category={pick.category} subcategory={pick.subcategory} />
          ))}
        </div>
      </div>

      {props.anchor.shelfId && (
        <p class={styles.shelfIndicator}>Part of a shelf: <A href={`/shelf/${props.anchor.shelfId}`} class={styles.shelfnavigation}>
          {props.anchor.shelfTitle}
          </A>
        </p> 
      )}

      <h2 class={styles.title}>
          {props.anchor.title}
      </h2>

      <div class={styles.contentWrapper}>
        <p class={styles.content}>{props.anchor.content}</p>
        <div class={styles.fade} />
      </div>

      <div class={styles.footer}>
        <span class={styles.remarkCount}>
          {props.anchor.remarkCount} {props.anchor.remarkCount === 1 ? 'remark' : 'remarks'}
        </span>
        <button
          class={styles.readMore}
          onClick={() => navigate(`/anchor/${props.anchor.id}`)}
        >
          Read more
        </button>
      </div>
    </article>
  )
}