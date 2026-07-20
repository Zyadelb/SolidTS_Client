import type { UserSummary } from '../../types'
import styles from './Avatar.module.css'

interface AvatarProps {
  user: UserSummary
  size?: 'sm' | 'md' | 'lg'
}

export default function Avatar(props: AvatarProps) {
  const initials = () => props.user.username[0].toUpperCase()
  const sizeClass = () => styles[props.size ?? 'md']

  return (
    <div class={`${styles.avatar} ${sizeClass()}`}>
      {props.user.profilePicture
        ? <img src={props.user.profilePicture} alt={props.user.username} class={styles.image} />
        : <span class={styles.initials}>{initials()}</span>
      }
    </div>
  )
}