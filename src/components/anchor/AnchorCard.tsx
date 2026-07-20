import { A } from '@solidjs/router'
import type { Anchor, Append, ReactionType } from '../../types'
import Avatar from '../ui/Avatar'
import styles from './AnchorCard.module.css'
import CategoryTag from '../ui/CategoryTag'
import ReactionBar from '../ui/ReactionBar'
import { formatDate } from '../../utils/date'
import TextInput from '../remark section/TextInput'

interface AnchorCardProps {
  anchor: Anchor
  isOwner?: boolean
  onReact?: (type: ReactionType) => void
  onAppendReact?: (appendId: string, type: ReactionType) => void
  onAppendSubmit?: (content: string) => void
}

export default function AnchorCard(props: AnchorCardProps) {
  return (
    <article class={styles.card}>
      <div class={styles.header}>
        <div class={styles.authorSection}>
          <A href={`/user/${props.anchor.author.username}`} class={styles.authorLink}>
            <Avatar user={props.anchor.author} size="sm" />
            <div class={styles.authorInfo}>
              <span class={styles.fullname}>{props.anchor.author.fullname}</span>
              <span class={styles.date}>{formatDate(props.anchor.createdAt)}</span>
            </div>
          </A>
        </div>
        <div class={styles.categorySection}>
          {props.anchor.categorization.map(pick => (
            <CategoryTag category={pick.category} subcategory={pick.subcategory} />
          ))}
        </div>
      </div>

      {props.anchor.shelfId && (
        <p class={styles.shelfIndicator}>Part of a shelf: <A href={`/shelf/${props.anchor.shelfId}`} class={styles.shelfnavigation}>
          {props.anchor.shelfTitle}
          </A>
        </p> 
      )}

      <h2 class={styles.title}>
          {props.anchor.title}
      </h2>

      <p class={styles.content}>{props.anchor.content}</p>


      <div class={styles.reactionRow}>
        <ReactionBar
          counts={props.anchor.reactionCounts}
          userReaction={props.anchor.userReaction}
          onReact={props.onReact}
        />
        {props.isOwner && props.anchor.insights && (
          <div class={styles.insights}>
            <span>{props.anchor.insights.impressions} impressions</span>
            <span>{props.anchor.insights.views} full views</span>
            <span>{props.anchor.insights.reactions} reactions</span>
          </div>
        )}
      </div>

      {props.anchor.appends.length > 0 && (
          <div class={styles.appends}>
            {props.anchor.appends.map(append => (
              <AppendBlock
                append={append}
                onReact={(type) => props.onAppendReact?.(append.id, type)}
              />
            ))}
          </div>
      )}

      {props.isOwner && (
        <TextInput
          anchorId={props.anchor.id}
          label="Append"
          noMinimum={false}
          placeholder="Add something..."
          onSubmit={props.onAppendSubmit}
        />
      )}
    </article>
  )
}

interface AppendBlockProps {
  append: Append
  onReact?: (type: ReactionType) => void
}

function AppendBlock(props: AppendBlockProps) {
  return (
    <div class={styles.append}>
      <div>
        <span class={styles.appendDate}>{formatDate(props.append.createdAt)}</span>
        <span class={styles.appendMarker}> › </span>
        <span class={styles.appendContent}>{props.append.content}</span>
      </div>
      <ReactionBar
        counts={props.append.reactions}
        userReaction={props.append.userReaction}
        onReact={props.onReact}
      />
    </div>
  )
}