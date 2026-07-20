import { theme, setTheme } from '../../context/theme'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const toggle = () => setTheme(theme() === 'light' ? 'dark' : 'light')

  return (
    <button
      class={styles.button}
      onClick={toggle}
      aria-label="Toggle theme"
    >
      {theme() === 'light' ? '🌙' : '☀️'}
    </button>
  )
}