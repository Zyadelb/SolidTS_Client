import type { Language } from '../../types'
import styles from './LanguagePicker.module.css'

interface LanguagePickerProps {
  languages: Language[]
  preferredLanguages: Language[]
  selected: Language
  onChange: (language: Language) => void
}

export default function LanguagePicker(props: LanguagePickerProps) {
  const preferredIds = () => new Set(props.preferredLanguages.map(l => l.id))
  const otherLanguages = () => props.languages.filter(l => !preferredIds().has(l.id))

  const allLanguages = () => [...props.preferredLanguages, ...otherLanguages()]

  return (
    <div class={styles.container}>
      <label class={styles.label}>Language</label>
      <select
        class={styles.select}
        value={props.selected.id}
        onChange={(e) => {
          const lang = allLanguages().find(l => l.id === e.target.value)
          if (lang) props.onChange(lang)
        }}
      >
        {props.preferredLanguages.length > 0 && (
          <optgroup label="Preferred">
            {props.preferredLanguages.map(lang => (
              <option value={lang.id}>{lang.name}</option>
            ))}
          </optgroup>
        )}
        {otherLanguages().length > 0 && (
          <optgroup label="More languages">
            {otherLanguages().map(lang => (
              <option value={lang.id}>{lang.name}</option>
            ))}
          </optgroup>
        )}
      </select>
    </div>
  )
}