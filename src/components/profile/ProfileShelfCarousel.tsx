import type { ShelfSummary } from '../../types'
import ShelfPreviewCard from '../shelf/ShelfPreviewCard'
import styles from './ProfileShelfCarousel.module.css'

interface ProfileShelfCarouselProps {
  shelves: ShelfSummary[]
}

export default function ProfileShelfCarousel(props: ProfileShelfCarouselProps) {
  let scrollRef: HTMLDivElement | undefined

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef) return
    scrollRef.scrollBy({
      left: direction === 'right' ? 420 : -420,
      behavior: 'smooth'
    })
  }

  return (
    <div class={styles.wrapper}>
      {props.shelves.length > 1 && (
        <button class={styles.arrow} onClick={() => scroll('left')}>‹</button>
      )}
      <div class={styles.track} ref={scrollRef}>
        {props.shelves.map(shelf => (
          <div class={styles.slide}>
            <ShelfPreviewCard shelf={shelf} variant="carousel" />
          </div>
        ))}
      </div>
      {props.shelves.length > 1 && (
        <button class={styles.arrow} onClick={() => scroll('right')}>›</button>
      )}
    </div>
  )
}