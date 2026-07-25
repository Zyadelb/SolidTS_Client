import type { AnchorSummary } from '../../types'
import AnchorPreviewCard from '../anchor/AnchorPreviewCard'
import styles from './ShelfCarousel.module.css'

interface ShelfCarouselProps {
  anchors: AnchorSummary[]
}

export default function ShelfCarousel(props: ShelfCarouselProps) {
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
      {props.anchors.length > 1 && (
        <button class={styles.arrow} onClick={() => scroll('left')}>‹</button>
      )}
      <div class={styles.track} ref={scrollRef}>
        {props.anchors.map(anchor => (
          <div class={styles.slide}>
            <AnchorPreviewCard anchor={anchor} variant="carousel" />
          </div>
        ))}
      </div>
      {props.anchors.length > 1 && (
        <button class={styles.arrow} onClick={() => scroll('right')}>›</button>
      )}
    </div>
  )
}