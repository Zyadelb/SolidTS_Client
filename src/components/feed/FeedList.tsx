import { For, Switch, Match } from 'solid-js'
import type { FeedItem, FeedType } from '../../types'
import AnchorPreviewCard from '../anchor/AnchorPreviewCard'
import ShelfPreviewCard from '../shelf/ShelfPreviewCard'
import styles from './FeedList.module.css'
import { A } from '@solidjs/router'

interface FeedListProps {
  items: FeedItem[]
  feedType: FeedType
  onLoadMore?: () => void
  hasMore: boolean
  loading: boolean
}

function EmptyState(props: { feedType: FeedType }) {
  return (
    <Switch>
      <Match when={props.feedType === 'shelves'}>
        <div class={styles.empty}>
          <p>You haven't subscribed to any shelves yet.</p>
          <p>
            <A href="/categories" class={styles.link}>Browse categories</A>
            {' '}to discover shelves.
          </p>
        </div>
      </Match>
      <Match when={props.feedType === 'following'}>
        <div class={styles.empty}>
          <p>You're not following anyone yet.</p>
          <p>
            <A href="/categories" class={styles.link}>Explore categories</A>
            {' '}to find voices you're interested in.
          </p>
        </div>
      </Match>
      <Match when={props.feedType === 'categories'}>
        <div class={styles.empty}>
          <p>You haven't subscribed to any categories yet.</p>
          <p>Head to the{' '}
            <A href="/categories" class={styles.link}>Categories tab</A>
            {' '}to start exploring.
          </p>
        </div>
      </Match>
    </Switch>
  )
}

export default function FeedList(props: FeedListProps) {
  return (
    <div class={styles.list}>
      {props.items.length === 0 && !props.loading && (
        <EmptyState feedType={props.feedType} />
      )}

      <For each={props.items}>
        {(item) => (
          item.type === 'anchor'
            ? <AnchorPreviewCard anchor={item.data} variant="list" />
            : <ShelfPreviewCard shelf={item.data} variant="list" />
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