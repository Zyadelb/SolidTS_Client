import { useAuth } from '../../context/auth'
import type { UserProfile } from '../../types'
import Avatar from '../ui/Avatar'
import styles from './ProfileHeader.module.css'

interface ProfileHeaderProps {
  profile: UserProfile
  onFollowToggle?: () => void
}

export default function ProfileHeader(props: ProfileHeaderProps) {
  const { user } = useAuth()
  const isOwner = () => user()?.id === props.profile.id
  const isFollowing = () => props.profile.isFollowing ?? false

  return (
    <div class={styles.container}>
      {props.profile.cover && (
        <div
          class={styles.cover}
          style={{ 'background-image': `url(${props.profile.cover})` }}
        />
      )}

      <div class={styles.body}>
        <div class={styles.avatarRow}>
          <Avatar user={props.profile} size="lg" />
          <div class={styles.info}>
            {props.profile.fullname && (
              <h1 class={styles.fullName}>{props.profile.fullname}</h1>
            )}
            <p class={styles.username}>@{props.profile.username}</p>
            {props.profile.bio && (
              <p class={styles.bio}>{props.profile.bio}</p>
            )}
          </div>
          <div class={styles.actions}>
            {isOwner() ? (
              <div class={styles.ownerStats}>
                {props.profile.followerCount !== undefined && (
                  <span class={styles.stat}>
                    <strong>{props.profile.followerCount}</strong> followers
                  </span>
                )}
                {props.profile.followingCount !== undefined && (
                  <span class={styles.stat}>
                    <strong>{props.profile.followingCount}</strong> following
                  </span>
                )}
              </div>
            ) : (
              <button
                class={styles.followButton}
                onClick={props.onFollowToggle}
              >
                {isFollowing() ? 'Following' : 'Follow'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}