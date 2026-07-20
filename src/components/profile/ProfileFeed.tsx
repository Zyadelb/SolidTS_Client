import { For } from 'solid-js'
import type { ProfileFeedItem } from '../../types'
import AnchorCard from '../feed/AnchorCard'
import RemarkCard from './RemarkCard'
import styles from './ProfileFeed.module.css'

interface ProfileFeedProps {
  items: ProfileFeedItem[]
  onLoadMore?: () => void
  hasMore: boolean
  loading: boolean
}

export default function ProfileFeed(props: ProfileFeedProps) {
  return (
    <div class={styles.feed}>
      <For each={props.items}>
        {(item) => (
          item.type === 'anchor'
            ? <AnchorCard anchor={item.data} />
            : <RemarkCard
                remark={item.data}
                anchorAuthorId={item.data.anchor?.isDeleted ? '' : (item.data.anchor?.author.id ?? '')}
              />
        )}
      </For>

      {props.loading && (
        <div class={styles.loading}>Loading...</div>
      )}

      {props.hasMore && !props.loading && (
        <button class={styles.loadMore} onClick={props.onLoadMore}>
          Load more
        </button>
      )}
    </div>
  )
}