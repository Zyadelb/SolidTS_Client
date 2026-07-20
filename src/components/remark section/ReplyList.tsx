import { A } from '@solidjs/router'
import { createSignal, For, Show } from 'solid-js'
import { useAuth } from '../../context/auth'
import type { Remark, ReactionType } from '../../types'
import Avatar from '../ui/Avatar'
import ReactionBar from '../ui/ReactionBar'
import styles from './ReplyList.module.css'
import { formatDate } from '../../utils/date'
import TextInput from './TextInput'

interface ReplyListProps {
  remark: Remark
  anchorAuthorId: string
  onReplyReact?: (replyId: string, type: ReactionType) => void
  onReplySubmit?: (content: string) => void
}

export default function ReplyList(props: ReplyListProps) {
  const { user } = useAuth()
  const [expanded, setExpanded] = createSignal(false)

  const canReply = () => {
    const uid = user()?.id
    if (!uid) return false
    // user cannot reply to their own remark if no replies exist yet
    if (uid === props.remark.author.id && count() === 0) return false
    if (uid === props.anchorAuthorId) return true
    if (uid === props.remark.author.id) return true
    if (props.remark.references.some(r => r.author.id === uid)) return true
    return false
  }

  const count = () => props.remark.replies.length

  return (
    <div class={styles.container}>
      {count() > 0 && (
        <button
          class={styles.toggle}
          onClick={() => setExpanded(!expanded())}
        >
          {expanded() ? '▲' : '▼'} {count()} {count() === 1 ? 'reply' : 'replies'}
        </button>
      )}

      <Show when={expanded()}>
        <div class={styles.replies}>
          <For each={props.remark.replies}>
            {(reply) => (
              <div class={styles.reply} id={`reply-${reply.id}`}>
                <A href={`/user/${reply.author.username}`} class={styles.authorLink}>
                  <Avatar user={reply.author} size="sm" />
                  <div class={styles.replyInfo}>
                    <div class={styles.fullname}>{reply.author.fullname}</div>
                    <div class={styles.date}>{formatDate(reply.createdAt)}</div>
                  </div>
                </A>
                <p class={styles.content}>{reply.content}</p>
                <ReactionBar
                  counts={reply.reactions}
                  userReaction={reply.userReaction}
                  onReact={(type) => props.onReplyReact?.(reply.id, type)}
                />
              </div>
            )}
          </For>
        </div>
      </Show>

      <Show when={canReply() && (expanded() || count() === 0)}>
        <TextInput
          anchorId={props.remark.id}
          onSubmit={props.onReplySubmit}
          label="Reply"
          noMinimum
          placeholder="Write a reply..."
        />
      </Show>
    </div>
  )
}