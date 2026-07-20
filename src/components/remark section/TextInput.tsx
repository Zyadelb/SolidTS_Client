import { createSignal } from 'solid-js'
import { useAuth } from '../../context/auth'
import type { Remark } from '../../types'
import styles from './TextInput.module.css'

interface TextInputProps {
  anchorId: string
  existingRemark?: Remark
  onSubmit?: (content: string) => void
  label?: string
  noMinimum?: boolean
  placeholder?: string
}



export default function TextInput(props: TextInputProps) {
  const { user } = useAuth()
  const [content, setContent] = createSignal('')
  const [error, setError] = createSignal('')

  const isAppend = () => !!props.existingRemark
  const wordCount = () => content().trim().split(/\s+/).filter(Boolean).length
  const hasContent = () => content().length > 0

  const minWords = () => props.noMinimum ? 1 : 50
  const showWordCount = () => !props.noMinimum && hasContent()
  
  const placeholder = () => props.placeholder ?? (isAppend() ? 'Add something...' : 'Write a remark...')

  const buttonLabel = () => props.label ?? (isAppend() ? 'Append' : 'Remark')

  const submit = () => {
    if (!props.noMinimum && wordCount() < 50) {
      setError(`Minimum 50 words required. You have ${wordCount()}.`)
      return
    }
    setError('')
    props.onSubmit?.(content())
    setContent('')
  }

  const handleInput = (e: Event) => {
    const el = e.target as HTMLTextAreaElement
    setContent(el.value)
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
  }

  if (!user()) return null

  return (
    <div class={styles.container}>
      <div class={styles.inputWrapper}>
        <textarea
          class={styles.textarea}
          value={content()}
          onInput={handleInput}
          placeholder={placeholder()}
          rows={1}
        />
        <button
          class={styles.submit}
          onClick={submit}
          disabled={wordCount() < minWords()}
        >
          {buttonLabel()}
        </button>
      </div>
      {hasContent() && (
        <div class={styles.footer}>
          {showWordCount() && (
            <span class={`${styles.wordCount} ${wordCount() >= 50 ? styles.wordCountMet : ''}`}>
              {wordCount()} - (Min. word count: 50)
            </span>
          )}
          {error() && <span class={styles.error}>{error()}</span>}
        </div>
      )}
    </div>
  )
}