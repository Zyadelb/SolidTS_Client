import { For } from 'solid-js'
import type { ProfileFeedItem } from '../../types'
import AnchorPreviewCard from '../anchor/AnchorPreviewCard'
import RemarkCard from '../remark/RemarkCard'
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
            ? <AnchorPreviewCard anchor={item.data} />
            : <RemarkCard
              remark={item.data}
              mainAuthorId={!item.data.anchor ? '' : (item.data.anchor.author.id ?? '')}
              showAnchorContext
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