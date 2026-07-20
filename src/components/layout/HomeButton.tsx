import { A, useLocation } from '@solidjs/router'
import { useAuth } from '../../context/auth'
import styles from './HomeButton.module.css'

export default function HomeButton() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user()) return null

  const isActive = () =>
    location.pathname === '/feed' ||
    location.pathname === '/categories'

  return (
    <A
      href="/feed"
      class={`${styles.button} ${isActive() ? styles.active : ''}`}
    >
      ⌂
    </A>
  )
}