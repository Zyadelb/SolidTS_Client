import { A } from '@solidjs/router'
import styles from './DraftNotFound.module.css'

export default function DraftNotFound() {
  return (
    <div class={styles.page}>
      <div class={styles.card}>
        <p class={styles.message}>Looks like you've stepped outside your draft.</p>
        <A href="/feed" class={styles.link}>Back to feed</A>
      </div>
    </div>
  )
}