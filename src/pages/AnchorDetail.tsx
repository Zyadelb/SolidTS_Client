import { Show } from 'solid-js'
import { useParams } from '@solidjs/router'
import { useAuth } from '../context/auth'
import type { ReactionType } from '../types'
import { getAnchor, updateAnchorReaction, updateAnchorAppendReaction } from '../store/anchorStore'
import RemarkSection from '../components/remark section/RemarkSection'
import AnchorCard from '../components/anchor/AnchorCard'
import styles from './AnchorDetail.module.css'

export default function AnchorDetail() {
  const params = useParams()
  const { user } = useAuth()

  const anchorId = () => params.id!
  const anchorAccessor = getAnchor(anchorId())
  const anchor = () => anchorAccessor()

  const isOwner = () => user()?.id === anchor()?.author.id

  const handleRemarkSubmit = (content: string) => {
    console.log('Submit remark or append:', content)
  }

  const handleReact = (type: ReactionType) => {
    updateAnchorReaction(anchorId(), type)
  }

  return (
    <Show when={anchor()}>
      {(a) => (
        <div class={styles.page}>
          <div class={styles.container}>
            <AnchorCard
              anchor={a()}
              isOwner={isOwner()}
              onReact={handleReact}
              onAppendReact={(id, type) => updateAnchorAppendReaction(anchorId(), id, type)}
              onAppendSubmit={(content) => console.log('Append submit:', content)}
            />

            <div class={styles.divider} />

            <RemarkSection
              targetId={a().id}
              targetAuthorId={a().author.id}
              remarks={a().remarks}
              isOwner={isOwner()}
              onRemarkSubmit={handleRemarkSubmit}
              onReact={(remarkId, type) => console.log('Remark react:', remarkId, type)}
              onAppendReact={(appendId, remarkId, type) => console.log('Append react:', appendId, remarkId, type)}
              onReplySubmit={(remarkId, content) => console.log('Reply:', remarkId, content)}
              onReplyReact={(replyId, remarkId, type) => console.log('Reply react:', replyId, remarkId, type)}
            />
          </div>
        </div>
      )}
    </Show>
  )
}