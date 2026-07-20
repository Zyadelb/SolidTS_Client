import { createSignal } from 'solid-js'
import styles from './NotificationBell.module.css'

export default function NotificationBell() {
  const [unread, setUnread] = createSignal(0)

  return (
    <button class={styles.button} aria-label="Notifications">
      <span class={styles.icon}>🔔</span>
      {unread() > 0 && (
        <span class={styles.badge}>{unread() > 99 ? '99+' : unread()}</span>
      )}
    </button>
  )
}