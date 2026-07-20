import { A } from '@solidjs/router'
import type { Shelf, ReactionType } from '../../types'
import { useAuth } from '../../context/auth'
import Avatar from '../ui/Avatar'
import CategoryTag from '../ui/CategoryTag'
import ReactionBar from '../ui/ReactionBar'
import styles from './ShelfHeader.module.css'
import { formatDate } from '../../utils/date'

interface ShelfHeaderProps {
  shelf: Shelf
  onReact?: (type: ReactionType) => void
  onSubscribeToggle?: () => void
}

export default function ShelfHeader(props: ShelfHeaderProps) {
  const { user } = useAuth()
  const isOwner = () => user()?.id === props.shelf.author.id

  return (
    <div class={styles.header}>
      <div class={styles.topRow}>
        <div class={styles.pills}>
          {props.shelf.categorization.map(pick => (
            <CategoryTag category={pick.category} subcategory={pick.subcategory} />
          ))}
        </div>
        {isOwner() && props.shelf.subscriberCount !== undefined && (
          <span class={styles.subscriberCount}>
            {props.shelf.subscriberCount} {props.shelf.subscriberCount === 1 ? 'subscriber' : 'subscribers'}
          </span>
        )}
      </div>

      <h1 class={styles.title}>{props.shelf.title}</h1>

      <div class={styles.byLine}>
        <A href={`/user/${props.shelf.author.username}`} class={styles.authorLink}>
          <Avatar user={props.shelf.author} size="sm" />
          <span class={styles.username}>{props.shelf.author.username}</span>
        </A>
        <span class={styles.dot}>·</span>
        <span class={styles.date}>{formatDate(props.shelf.createdAt)}</span>
      </div>

      <p class={styles.description}>{props.shelf.description}</p>

      {!isOwner() && (
        <button
          class={styles.subscribeButton}
          onClick={props.onSubscribeToggle}
        >
          {props.shelf.isSubscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      )}

      <div class={styles.divider} />

      <ReactionBar
        counts={props.shelf.reactionCounts}
        userReaction={props.shelf.userReaction}
        onReact={props.onReact}
      />
    </div>
  )
}