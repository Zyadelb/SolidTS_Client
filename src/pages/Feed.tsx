import { createSignal, createMemo } from 'solid-js'
import { useAuth } from '../context/auth'
import type { FeedType, SortMode } from '../types'
import { getAllAnchorSummaries } from '../store/anchorStore'
import { getAllShelfSummaries } from '../store/shelfStore'
import FeedTabs from '../components/feed/FeedTabs'
import SortToggle from '../components/feed/SortToggle'
import LanguageFilter from '../components/feed/LanguageFilter'
import FeedList from '../components/feed/FeedList'
import styles from './Feed.module.css'

export default function Feed() {
  const { user } = useAuth()
  const [feedType, setFeedType] = createSignal<FeedType>('shelves')
  const [sortMode, setSortMode] = createSignal<SortMode>('latest-activity')
  const [languageId, setLanguageId] = createSignal<string | undefined>(undefined)
  const [loading] = createSignal(false)
  const [hasMore] = createSignal(false)

  const anchorSummaries = getAllAnchorSummaries()
  const shelfSummaries = getAllShelfSummaries()

  const items = createMemo(() => {
    const anchors = anchorSummaries().map(a => ({ type: 'anchor' as const, data: a }))
    const shelves = shelfSummaries().map(s => ({ type: 'shelf' as const, data: s }))
    return [...anchors, ...shelves].sort((a, b) =>
      new Date(b.data.createdAt).getTime() - new Date(a.data.createdAt).getTime()
    )
  })

  const handleLoadMore = () => {
    console.log('Load more')
  }

  const handleTabChange = (type: FeedType) => {
    setFeedType(type)
  }

  return (
    <div class={styles.page}>
      <div class={styles.controls}>
        <FeedTabs active={feedType()} onChange={handleTabChange} />
        <div class={styles.rightControls}>
          {feedType() === 'categories' && (
            <LanguageFilter
              languages={user()?.preferredLanguages ?? []}
              active={languageId()}
              onChange={setLanguageId}
            />
          )}
          <SortToggle active={sortMode()} onChange={setSortMode} />
        </div>
      </div>
      <FeedList
        items={items()}
        feedType={feedType()}
        onLoadMore={handleLoadMore}
        hasMore={hasMore()}
        loading={loading()}
      />
    </div>
  )
}