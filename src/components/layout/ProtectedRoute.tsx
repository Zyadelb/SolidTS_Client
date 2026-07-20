import type { RouteSectionProps } from '@solidjs/router'
import { A } from '@solidjs/router'
import { useAuth } from '../../context/auth'
import styles from './ProtectedRoute.module.css'

export default function ProtectedRoute(props: RouteSectionProps) {
  const { user } = useAuth()

  if (!user()) {
    return (
      <div class={styles.page}>
        <div class={styles.card}>
          <p class={styles.message}>You need to be logged in to view this page.</p>
          <div class={styles.actions}>
            <A href="/login" class={styles.login}>Log in</A>
            <A href="/register" class={styles.register}>Register</A>
          </div>
        </div>
      </div>
    )
  }

  return <>{props.children}</>
}