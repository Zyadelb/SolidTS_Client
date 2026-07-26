import type { Shelf, ReactionType } from '../../types'
import { useAuth } from '../../context/auth'
import Byline from '../ui/Byline'
import CategoryTag from '../ui/CategoryTag'
import ReactionBar from '../ui/ReactionBar'
import styles from './ShelfHeader.module.css'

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
      <Byline user={props.shelf.author} date={props.shelf.createdAt} size = "lg"/>

      <h1 class={styles.title}>{props.shelf.title}</h1>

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