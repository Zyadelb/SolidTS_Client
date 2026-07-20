import { createSignal } from 'solid-js'
import { useNavigate } from '@solidjs/router'
import { useAuth } from '../../context/auth'
import styles from './UserMenu.module.css'

export default function UserMenu() {
  const { user, setUser } = useAuth()
  const [open, setOpen] = createSignal(false)
  const navigate = useNavigate()

  const logout = () => {
    setUser(null)
    setOpen(false)
    navigate('/')
  }

  return (
    <div class={styles.container}>
      <button
        class={styles.trigger}
        onClick={() => setOpen(!open())}
        aria-label="User menu"
      >
        {user()?.profilePicture
          ? <img src={user()!.profilePicture} class={styles.avatar} alt="" />
          : <span class={styles.initials}>{user()?.username[0].toUpperCase()}</span>
        }
      </button>

      {open() && (
        <div class={styles.dropdown}>
          <a href={`/user/${user()?.username}`} class={styles.item}>My Profile</a>
          <a href="/bookmarks" class={styles.item}>Bookmarks</a>
          <a href="/feed/drafts" class={styles.item}>Drafts</a>
          <a href="/settings" class={styles.item}>Settings</a>
          <div class={styles.divider} />
          <button class={styles.item} onClick={logout}>Log out</button>
        </div>
      )}
    </div>
  )
}