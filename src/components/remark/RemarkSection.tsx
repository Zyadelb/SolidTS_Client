import { useAuth } from '../../context/auth'
import type { Remark, ReactionType } from '../../types'
import RemarkCard from './RemarkCard'
import styles from './RemarkSection.module.css'
import TextInput from '../ui/TextInput'

interface RemarkSectionProps {
  targetId: string
  targetAuthorId: string
  remarks: Remark[]
  isOwner: boolean
  onRemarkSubmit: (content: string) => void
  onReact: (remarkId: string, type: ReactionType) => void
  onAppendReact: (appendId: string, remarkId: string, type: ReactionType) => void
  onReplySubmit: (remarkId: string, content: string) => void
  onReplyReact: (replyId: string, remarkId: string, type: ReactionType) => void
}

export default function RemarkSection(props: RemarkSectionProps) {
  const { user } = useAuth()

  const userRemark = () => props.remarks.find(r => r.author.id === user()?.id)
  const otherRemarks = () => props.remarks.filter(r => r.author.id !== user()?.id)

  return (
    <section class={styles.section}>
      <h2 class={styles.title}>
        {props.remarks.length} {props.remarks.length === 1 ? 'Remark' : 'Remarks'}
      </h2>

      {!props.isOwner && (
        <div class={styles.userRemarkSection}>
          {userRemark() ? (
            <RemarkCard
              remark={userRemark()!}
              mainAuthorId={props.targetAuthorId}
              isOwnRemark
              onReact={(type) => props.onReact(userRemark()!.id, type)}
              onAppendReact={(id, type) => props.onAppendReact(id, userRemark()!.id, type)}
              onAppendSubmit={(content) => props.onRemarkSubmit(content)}
              onReplySubmit={(content) => props.onReplySubmit(userRemark()!.id, content)}
              onReplyReact={(id, type) => props.onReplyReact(id, userRemark()!.id, type)}
            />
          ) : (
            <TextInput
              anchorId={props.targetId}
              onSubmit={props.onRemarkSubmit}
              placeholder="Write a remark..."
            />
          )}
        </div>
      )}

      <div class={styles.remarkList}>
        {otherRemarks().map(remark => (
          <RemarkCard
            remark={remark}
            mainAuthorId={props.targetAuthorId}
            onReact={(type) => props.onReact(remark.id, type)}
            onAppendReact={(id, type) => props.onAppendReact(id, remark.id, type)}
            onReplySubmit={(content) => props.onReplySubmit(remark.id, content)}
            onReplyReact={(id, type) => props.onReplyReact(id, remark.id, type)}
          />
        ))}
      </div>
    </section>
  )
}