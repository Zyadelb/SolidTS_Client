import { A, useLocation } from '@solidjs/router'
import styles from './NavigationTabs.module.css'

export default function NavigationTabs() {
  const location = useLocation()

  const feedActive = () => location.pathname === '/feed'
  const categoriesActive = () => location.pathname === '/categories'

  return (
    <nav class={styles.nav}>
      <A
        href="/feed"
        class={`${styles.tab} ${feedActive() ? styles.active : ''}`}
      >
        Feed
      </A>
      <A
        href="/categories"
        class={`${styles.tab} ${categoriesActive() ? styles.active : ''}`}
      >
        Categories
      </A>
    </nav>
  )
}