import { createSignal } from 'solid-js'
import { useAuth } from '../context/auth'
import type { UserProfile, ShelfSummary, ProfileFeedItem } from '../types'
import ProfileHeader from '../components/profile/ProfileHeader'
import ProfileShelfCarousel from '../components/profile/ProfileShelfCarousel'
import ProfileFeed from '../components/profile/ProfileFeed'
import styles from './Profile.module.css'

const MOCK_PROFILE: UserProfile = {
  id: 'u2',
  username: 'noha',
  fullname: 'Noha Salah',
  profilePicture: undefined,
  cover: undefined,
  bio: 'Historian of the early modern Islamic world. Interested in administrative history, political philosophy, and the long aftermath of empire.',
  tier: 'paid',
  followerCount: 142,
  followingCount: 38,
  isFollowing: false,
  preferredLanguages: [
    { id: '1', code: 'en', name: 'English' },
    { id: '2', code: 'ar', name: 'Arabic' },
  ],
}

const MOCK_SHELVES: ShelfSummary[] = [
  {
    id: '2',
    author: { id: 'u2', username: 'noha', fullname: 'Noha Salah', profilePicture: undefined },
    language: { id: '1', code: 'en', name: 'English' },
    title: 'The Mughal Administrative Tradition',
    description: 'A collection examining how the Mughal empire managed its vast territories through bureaucratic innovation and religious pluralism.',
    createdAt: '2025-05-20T08:30:00Z',
    categorization: {
      categories: [{ id: 'c2', name: 'History', thumbnail: undefined, subcategories: [], subscriberCount: 2400, isSubscribed: true }],
      subcategories: [{ id: 's2', name: 'Islamic History', thumbnail: undefined, categoryId: 'c2', subscriberCount: 560, isSubscribed: true }],
    },
    anchorCount: 3,
    searchable: true,
  },
]

const MOCK_FEED: ProfileFeedItem[] = [
  {
    type: 'anchor',
    data: {
      id: 'a1',
      title: 'The Mansabdari System and Its Origins',
      author: { id: 'u2', username: 'noha', fullname: 'Noha Salah', profilePicture: undefined },
      language: { id: '1', code: 'en', name: 'English' },
      content: `The mansabdari system introduced by Akbar in the 1570s represented one of the most sophisticated attempts to rationalize imperial administration in the early modern world. At its core, the system assigned every imperial official a numerical rank — a mansab — that determined both their salary and the number of cavalry they were obligated to maintain. This dual structure, separating the zat rank from the sawar rank, gave the emperor precise control over the relationship between bureaucratic status and military obligation.`,
      createdAt: '2025-05-21T09:00:00Z',
      shelfId: '2',
      shelfTitle: 'The Mughal Administrative Tradition',
      categorization: {
        categories: [{ id: 'c2', name: 'History', thumbnail: undefined, subcategories: [], subscriberCount: 2400, isSubscribed: true }],
        subcategories: [{ id: 's2', name: 'Islamic History', thumbnail: undefined, categoryId: 'c2', subscriberCount: 560, isSubscribed: true }],
      },
      remarkCount: 4,
      searchable: true,
    }
  },
  {
    type: 'remark',
    data: {
      id: 'rs1',
      author: { id: 'u2', username: 'noha', fullname: 'Noha Salah', profilePicture: undefined },
      anchor: {
        id: '1',
        author: { id: '00000000-0000-0000-0000-000000000001', username: 'zyad', fullname: 'Zyad Fathy', profilePicture: undefined },
        content: 'The mansabdari system introduced by Akbar in the 1570s represented one of the most sophisticated attempts to rationalize imperial administration in the early modern world. At its core, the system assigned every imperial official a numerical rank — a mansab — that determined both their salary and the number of cavalry they were obligated to maintain. This dual structure, separating the zat rank from the sawar rank, gave the emperor precise control over the relationship between bureaucratic status and military obligation.',
        createdAt: '2025-06-01T10:00:00Z',
        isDeleted: false,
      },
      content: `The framing of this anchor around the tension between centralization and pluralism is exactly right. What strikes me most about the Mughal case is how the mansabdari system created a kind of portable loyalty — officials were attached to the emperor rather than to territory, which solved the problem of centrifugal feudalism but created a different vulnerability.`,
      createdAt: '2025-06-01T10:00:00Z',
      references: [],
      reactions: { Agree: 8, Disagree: 0, Support: 5, Inspired: 12, Curious: 3 },
      userReaction: undefined,
      appends: [],
      replies: [],
    }
  },
]

export default function Profile() {
  const { user } = useAuth()
  const [profile, setProfile] = createSignal<UserProfile>(MOCK_PROFILE)
  const [shelves, setShelves] = createSignal<ShelfSummary[]>(MOCK_SHELVES)
  const [feedItems, setFeedItems] = createSignal<ProfileFeedItem[]>(MOCK_FEED)

  const isOwner = () => user()?.id === profile().id

  return (
    <div class={styles.page}>
      <div class={styles.container}>
        <ProfileHeader
          profile={profile()}
          onFollowToggle={() => console.log('Follow toggle')}
        />

        {shelves().length > 0 && (
          <ProfileShelfCarousel shelves={shelves()} />
        )}

        <div class={styles.divider} />

        <ProfileFeed
          items={feedItems()}
          hasMore={false}
          loading={false}
          onLoadMore={() => console.log('Load more')}
        />
      </div>
    </div>
  )
}