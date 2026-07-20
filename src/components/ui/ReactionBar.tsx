import type { ReactionCounts, ReactionType, UserReaction } from '../../types'
import styles from './ReactionBar.module.css'

interface ReactionBarProps {
  counts: ReactionCounts
  userReaction?: UserReaction
  onReact?: (type: ReactionType) => void
  remarkCount?: number
}

const REACTIONS: { type: ReactionType; label: string }[] = [
  { type: 'Agree', label: '✓' },
  { type: 'Disagree', label: '✗' },
  { type: 'Support', label: '♥' },
  { type: 'Inspired', label: '✦' },
  { type: 'Curious', label: '?' },
]

export default function ReactionBar(props: ReactionBarProps) {
  const isActive = (type: ReactionType) =>
    props.userReaction?.type === type

  return (
    <div class={styles.bar}>
      {REACTIONS.map(({ type, label }) => (
        <button
          class={`${styles.reaction} ${isActive(type) ? styles.active : ''}`}
          onClick={() => props.onReact?.(type)}
          title={type}
        >
          <span class={styles.label}>{label}</span>
          <span class={styles.count}>{props.counts[type]}</span>
        </button>
      ))}
      {props.remarkCount !== undefined && (
        <div class={styles.remarks}>
          {props.remarkCount} Remarks
        </div>
      )}
    </div>
  )
}