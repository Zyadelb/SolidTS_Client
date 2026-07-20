import { A } from '@solidjs/router'
import { createSignal, For, Show } from 'solid-js'
import type { Remark, ReactionType, RemarkSummary } from '../../types'
import Avatar from '../ui/Avatar'
import ReactionBar from '../ui/ReactionBar'
import ReplyList from '../remark section/ReplyList'
import styles from './RemarkCard.module.css'
import { formatDate } from '../../utils/date'
import TextInput from '../remark section/TextInput'

interface RemarkCardProps {
  remark: Remark
  anchorAuthorId: string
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
      <A href={`/user/${props.remark.author.username}`} class={styles.authorLink}>
        <Avatar user={props.remark.author} size="sm" />
        <div class={styles.authorInfo}>
          <span class={styles.fullname}>{props.remark.author.fullname}</span>
          <span class={styles.date}>{formatDate(props.remark.createdAt)}</span>
        </div>
      </A>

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

      {props.remark.anchor && (
        <div
          class={`${styles.anchorEmbed} ${props.remark.anchor.isDeleted ? styles.anchorEmbedDeleted : ''}`}
          onClick={() => {
            if (!props.remark.anchor?.isDeleted) {
              window.location.href = `/anchor/${props.remark.anchor?.id}`
            }
          }}
        >
          {props.remark.anchor.isDeleted ? (
            <p class={styles.anchorEmbedDeletedText}>This anchor is no longer available</p>
          ) : (
            <>
              <div class={styles.anchorEmbedHeader}>
                <Avatar user={props.remark.anchor.author} size="sm" />
                <div class={styles.authorInfo}>
                  <span class={styles.fullname}>{props.remark.anchor.author.fullname ?? props.remark.anchor.author.username}</span>
                  <span class={styles.date}>{formatDate(props.remark.anchor.createdAt)}</span>
                </div>
              </div>
              <p class={styles.anchorEmbedContent}>{props.remark.anchor.content}</p>
            </>
          )}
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
        anchorAuthorId={props.anchorAuthorId}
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
              <div class={styles.referenceHeader}>
                <Avatar user={props.reference.author} size="sm" />
                <div class={styles.referenceInfo}>
                  <div class={styles.referenceUsername}>{props.reference.author.username}</div>
                  <div class={styles.referenceDate}>{formatDate(props.reference.createdAt)}</div>
                </div>
              </div>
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