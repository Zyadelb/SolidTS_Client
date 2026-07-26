import { createSignal, For, Show } from 'solid-js'
import type { Remark, ReactionType, RemarkSummary } from '../../types'
import ReactionBar from '../ui/ReactionBar'
import ReplyList from './ReplyList'
import styles from './RemarkCard.module.css'
import Byline from '../ui/Byline'
import { formatDate } from '../../utils/date'
import TextInput from '../ui/TextInput'

interface RemarkCardProps {
  remark: Remark
  mainAuthorId: string
  showAnchorContext?: boolean   // true on profile feeds, false/omitted on the anchor's own page
  isOwnRemark?: boolean
  onReact?: (type: ReactionType) => void
  onAppendReact?: (appendId: string, type: ReactionType) => void
  onAppendSubmit?: (content: string) => void
  onReplyReact?: (replyId: string, type: ReactionType) => void
  onReplySubmit?: (content: string) => void
}

export default function RemarkCard(props: RemarkCardProps) {
  return (
    <div class={styles.card} id={`remark-${props.remark.id}`}>
      <Byline user={props.remark.author} date={props.remark.createdAt} />

      <Show when={props.remark.references.length > 0}>
        <div class={styles.references}>
          <For each={props.remark.references}>
            {(ref, index) => (
              <ReferenceBlock
                reference={ref}
                label={`Reference ${index() + 1}`}
              />
            )}
          </For>
        </div>
      </Show>

      <p class={styles.content}>{props.remark.content}</p>

      {props.showAnchorContext && props.remark.context === 'anchor' && props.remark.anchor && (
        <div class={styles.embed} onClick={() => window.location.href = `/anchor/${props.remark.anchor!.id}`}>
          <Byline user={props.remark.anchor.author} date={props.remark.anchor.createdAt} />
          <p class={styles.embedContent}>{props.remark.anchor.content}</p>
        </div>
      )}

      {props.showAnchorContext && props.remark.context === 'shelf' && props.remark.shelf && (
        <div class={styles.embed} onClick={() => window.location.href = `/shelf/${props.remark.shelf!.id}`}>
          <Byline user={props.remark.shelf.author} date={props.remark.shelf.createdAt} />
          <p class={styles.embedContent}>{props.remark.shelf.description}</p>
        </div>
      )}

      <ReactionBar
        counts={props.remark.reactions}
        userReaction={props.remark.userReaction}
        onReact={props.onReact}
      />

      <Show when={props.remark.appends.length > 0}>
        <div class={styles.appends}>
          <For each={props.remark.appends}>
            {(append) => (
              <div class={styles.append}>
                <div class={styles.appendMeta}>
                  <span class={styles.appendDate}>{formatDate(append.createdAt)}</span>
                  <span class={styles.appendMarker}> › </span>
                </div>
                <p class={styles.appendContent}>{append.content}</p>
                <ReactionBar
                  counts={append.reactions}
                  userReaction={append.userReaction}
                  onReact={(type) => props.onAppendReact?.(append.id, type)}
                />
              </div>
            )}
          </For>
        </div>
      </Show>

      <div>
        {props.isOwnRemark && (
          <TextInput
            anchorId={props.remark.id}
            existingRemark={props.remark}
            placeholder="Add something..."
            onSubmit={props.onAppendSubmit}
          />
        )}
      </div>

      <ReplyList
        remark={props.remark}
        mainAuthorId={props.mainAuthorId}
        onReplyReact={props.onReplyReact}
        onReplySubmit={props.onReplySubmit}
      />
    </div>
  )
}

interface ReferenceBlockProps {
  reference: RemarkSummary
  label: string
}

function ReferenceBlock(props: ReferenceBlockProps) {
  const [open, setOpen] = createSignal(false)
  const isDeleted = props.reference.id === '00000000-0000-0000-0000-000000000000'

  return (
    <div class={styles.reference}>
      <button
        class={`${styles.referenceToggle} ${open() ? styles.referenceToggleOpen : ''}`}
        onClick={() => setOpen(!open())}
      >
        <span>{props.label}</span>
        <span class={styles.referenceChevron}>{open() ? '▼' : '›'}</span>
      </button>
      <Show when={open()}>
        <div class={styles.referenceContent}>
          {isDeleted ? (
            <p class={styles.referenceDeleted}>[This remark has been deleted]</p>
          ) : (
            <div
              class={styles.referenceBody}
              onClick={() => document.getElementById(`remark-${props.reference.id}`)?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Byline user={props.reference.author} date={props.reference.createdAt} />
              <p class={styles.referenceText}>{props.reference.content}</p>
              {props.reference.appends.length > 0 && (
                <div class={styles.referenceAppends}>
                  {props.reference.appends.map(append => (
                    <div>
                      <span class={styles.appendDate}>{formatDate(append.createdAt)}</span>
                      <span class={styles.appendMarker}> › </span>
                      <span class={styles.appendText}>{append.content}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </Show>
    </div>
  )
}