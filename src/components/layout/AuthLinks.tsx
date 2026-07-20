import { A } from '@solidjs/router'
import styles from './AuthLinks.module.css'

export default function AuthLinks() {
  return (
    <div class={styles.container}>
      <A href="/login" class={styles.login}>
        Log in
      </A>
      <A href="/register" class={styles.register}>
        Register
      </A>
    </div>
  )
}