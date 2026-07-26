// src/components/ui/Byline.tsx
import { A } from '@solidjs/router'
import type { UserSummary } from '../../types'
import Avatar from './Avatar'
import { formatDate } from '../../utils/date'
import styles from './Byline.module.css'

interface BylineProps {
  user: UserSummary
  date: string
  size?: 'sm' | 'lg'
}

export default function Byline(props: BylineProps) {
  const size = () => props.size ?? 'sm'

  return (
    <div class={styles.container} data-size={size()}>
      <A href={`/user/${props.user.username}`} class={styles.avatarLink}>
        <Avatar user={props.user} size={size()} />
      </A>
      <div class={styles.info}>
        <A href={`/user/${props.user.username}`} class={styles.nameLink}>
          <span class={styles.fullname}>{props.user.fullname}</span>
        </A>
        <span class={styles.date}>{formatDate(props.date)}</span>
      </div>
    </div>
  )
}