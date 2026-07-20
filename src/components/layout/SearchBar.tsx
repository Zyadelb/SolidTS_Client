import { createSignal } from 'solid-js'
import styles from './SearchBar.module.css'

export default function SearchBar() {
  const [query, setQuery] = createSignal('')
  const [focused, setFocused] = createSignal(false)

  return (
    <div class={styles.container}>
      <input
        type="text"
        class={styles.input}
        placeholder="Search..."
        value={query()}
        onInput={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {focused() && query().length > 0 && (
        <div class={styles.dropdown}>
          <div class={styles.section}>Users</div>
          <div class={styles.section}>Anchors</div>
          <div class={styles.section}>Shelves</div>
          <div class={styles.section}>Categories</div>
          <div class={styles.section}>Subcategories</div>
        </div>
      )}
    </div>
  )
}