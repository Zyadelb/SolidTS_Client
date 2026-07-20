import { useAuth } from '../../context/auth'
import Logo from './Logo'
import HomeButton from './HomeButton'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'
import NotificationBell from './NotificationBell'
import UserMenu from './UserMenu'
import AuthLinks from './AuthLinks'
import styles from './TopBar.module.css'

export default function TopBar() {
  const { user } = useAuth()

  return (
    <header class={styles.topbar}>
      <div class={styles.row1}>
        <Logo />
      </div>
      <div class={styles.row2}>
        <HomeButton />
        <SearchBar />
        <div class={styles.rightGroup}>
          <ThemeToggle />
          {user() ? (
            <>
              <NotificationBell />
              <UserMenu />
            </>
          ) : (
            <AuthLinks />
          )}
        </div>
      </div>
    </header>
  )
}

