import type { FeedType } from '../../types'
import styles from './FeedTabs.module.css'

interface FeedTabsProps {
  active: FeedType
  onChange: (type: FeedType) => void
}

const TABS: { type: FeedType; label: string }[] = [
  { type: 'shelves', label: 'Library' },
  { type: 'following', label: 'Voices' },
  { type: 'categories', label: 'Explore' },
]

export default function FeedTabs(props: FeedTabsProps) {
  return (
    <div class={styles.tabs}>
      {TABS.map(tab => (
        <button
          class={`${styles.tab} ${props.active === tab.type ? styles.active : ''}`}
          onClick={() => props.onChange(tab.type)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}