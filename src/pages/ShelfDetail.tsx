import { useParams } from '@solidjs/router'
import { Show } from 'solid-js'
import { useAuth } from '../context/auth'
import { getShelf, updateShelfReaction, toggleShelfSubscription } from '../store/shelfStore'
import ShelfHeader from '../components/shelf/ShelfHeader'
import ShelfCarousel from '../components/shelf/ShelfCarousel'
import RemarkSection from '../components/remark section/RemarkSection'
import styles from './ShelfDetail.module.css'

export default function ShelfDetail() {
  const params = useParams()
  const { user } = useAuth()

  const shelfId = () => params.id!
  const shelfAccessor = getShelf(shelfId())
  const shelf = () => shelfAccessor()

  const isOwner = () => user()?.id === shelf()?.author.id

  return (
    <Show when={shelf()}>
      {(s) => (
        <div class={styles.page}>
          <div class={styles.container}>
            <ShelfHeader
              shelf={s()}
              onReact={(type) => updateShelfReaction(shelfId(), type)}
              onSubscribeToggle={() => toggleShelfSubscription(shelfId())}
            />

            <ShelfCarousel anchors={s().anchors} />

            <div class={styles.divider} />

            <RemarkSection
              targetId={s().id}
              targetAuthorId={s().author.id}
              remarks={s().remarks}
              isOwner={isOwner()}
              onRemarkSubmit={(content) => console.log('Remark submit:', content)}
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