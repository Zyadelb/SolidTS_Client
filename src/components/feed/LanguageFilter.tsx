import type { Language } from '../../types'
import styles from './LanguageFilter.module.css'

interface LanguageFilterProps {
  languages: Language[]
  active: string | undefined  // undefined = 'All'
  onChange: (languageId: string | undefined) => void
}

export default function LanguageFilter(props: LanguageFilterProps) {
  return (
    <select
      class={styles.select}
      value={props.active ?? ''}
      onChange={(e) => {
        const val = e.target.value
        props.onChange(val === '' ? undefined : val)
      }}
    >
      <option value="">All languages</option>
      {props.languages.map(lang => (
        <option value={lang.id}>{lang.name}</option>
      ))}
    </select>
  )
}