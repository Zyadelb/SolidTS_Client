import type { SortMode } from '../../types'
import styles from './SortToggle.module.css'

interface SortToggleProps {
  active: SortMode
  onChange: (mode: SortMode) => void
}

const MODES: { mode: SortMode; label: string }[] = [
  { mode: 'latest-activity', label: 'Latest activity' },
  { mode: 'date-posted', label: 'Date posted' },
]

export default function SortToggle(props: SortToggleProps) {
  return (
    <div class={styles.toggle}>
      {MODES.map(({ mode, label }) => (
        <button
          class={`${styles.option} ${props.active === mode ? styles.active : ''}`}
          onClick={() => props.onChange(mode)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}