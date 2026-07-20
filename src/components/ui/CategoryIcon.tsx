import styles from './CategoryIcon.module.css'

interface CategoryIconProps {
  icon?: string
  size?: 'sm' | 'md'
}

const ICONS: Record<string, string> = {
  laptop: 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9H4V5zM2 18h20',
  gamepad: 'M6 12h4m-2-2v4m7-3h.01M17 13h.01M8 8h8a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4z',
  image: 'M4 4h16v16H4V4zm4 8l3-3 5 5M8 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  book: 'M4 4h6a2 2 0 0 1 2 2v14a1 1 0 0 0-1-1H4V4zm16 0h-6a2 2 0 0 0-2 2v14a1 1 0 0 1 1-1h7V4z',
  flask: 'M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z',
  landmark: 'M3 21h18M4 21V9l8-5 8 5v12M9 21v-6h6v6',
}

export default function CategoryIcon(props: CategoryIconProps) {
  const path = () => ICONS[props.icon ?? ''] ?? ICONS.book
  const px = () => props.size === 'sm' ? 20 : 28

  return (
    <svg
      class={styles.icon}
      width={px()}
      height={px()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d={path()} />
    </svg>
  )
}