import type { ShelfSummary } from '../../types'
import styles from './ShelfPicker.module.css'

interface ShelfPickerProps {
  shelves: ShelfSummary[]
  selectedShelfId?: string
  onChange: (shelfId: string | undefined) => void
}

export default function ShelfPicker(props: ShelfPickerProps) {
  return (
    <div class={styles.container}>
      <label class={styles.label}>Attach to a shelf</label>
      <select
        class={styles.select}
        value={props.selectedShelfId ?? ''}
        onChange={(e) => {
          const val = e.target.value
          props.onChange(val === '' ? undefined : val)
        }}
      >
        <option value="">None — standalone anchor</option>
        {props.shelves.map(shelf => (
          <option value={shelf.id}>{shelf.title}</option>
        ))}
      </select>
    </div>
  )
}