import { createStore } from 'solid-js/store'
import type { Shelf, ShelfSummary, ReactionType } from '../types'

interface ShelfStoreState {
  shelves: Record<string, Shelf>
  summaries: Record<string, ShelfSummary>
  loading: Record<string, boolean>
  errors: Record<string, string | undefined>
}

const [store, setStore] = createStore<ShelfStoreState>({
  shelves: {},
  summaries: {},
  loading: {},
  errors: {},
})

// TODO: replace with real API call
async function fetchShelfFromApi(shelfId: string): Promise<Shelf | null> {
  return MOCK_SHELVES[shelfId] ?? null
}

// TODO: replace with real API call
async function fetchShelfSummariesFromApi(): Promise<ShelfSummary[]> {
  return Object.values(MOCK_SHELF_SUMMARIES)
}

export function getShelf(shelfId: string) {
  if (!store.shelves[shelfId] && !store.loading[shelfId]) {
    loadShelf(shelfId)
  }
  return () => store.shelves[shelfId]
}

export function isShelfLoading(shelfId: string) {
  return () => store.loading[shelfId] ?? false
}

export function getShelfError(shelfId: string) {
  return () => store.errors[shelfId]
}

async function loadShelf(shelfId: string) {
  setStore('loading', shelfId, true)
  setStore('errors', shelfId, undefined)

  try {
    const shelf = await fetchShelfFromApi(shelfId)
    if (shelf) {
      setStore('shelves', shelfId, shelf)
    } else {
      setStore('errors', shelfId, 'not_found')
    }
  } catch {
    setStore('errors', shelfId, 'fetch_failed')
  } finally {
    setStore('loading', shelfId, false)
  }
}

let summariesLoaded = false

export function getAllShelfSummaries() {
  if (!summariesLoaded) {
    summariesLoaded = true
    loadAllSummaries()
  }
  return () => Object.values(store.summaries)
}

async function loadAllSummaries() {
  const summaries = await fetchShelfSummariesFromApi()
  summaries.forEach(s => setStore('summaries', s.id, s))
}

export function updateShelfReaction(shelfId: string, type: ReactionType) {
  const shelf = store.shelves[shelfId]
  if (!shelf) return
  setStore('shelves', shelfId, 'userReaction', { type })
  setStore('shelves', shelfId, 'reactionCounts', type, (c) => c + 1)
}

export function toggleShelfSubscription(shelfId: string) {
  const shelf = store.shelves[shelfId]
  if (!shelf) return
  setStore('shelves', shelfId, 'isSubscribed', !shelf.isSubscribed)
}

// ─── Mock backing data ──────────────────────────────────────

const noha = { id: 'u2', username: 'Noha', fullname: 'Noha Salah', profilePicture: undefined }

const history = { id: 'c2', name: 'History', icon: 'book', subcategories: [], subscriberCount: 2400 }
const politicalScience = { id: 'c3', name: 'Political Science', icon: 'landmark', subcategories: [], subscriberCount: 980 }
const islamicHistory = { id: 's2', categoryId: 'c2', name: 'Islamic History', subscriberCount: 560 }

const anchorSummary1: import('../types').AnchorSummary = {
  id: 'a1',
  title: 'The Mansabdari System and Its Origins',
  author: noha,
  language: { id: '1', code: 'en', name: 'English' },
  content: `The mansabdari system introduced by Akbar in the 1570s represented one of the most sophisticated attempts to rationalize imperial administration in the early modern world. At its core, the system assigned every imperial official a numerical rank — a mansab — that determined both their salary and the number of cavalry they were obligated to maintain. This dual structure, separating the zat rank from the sawar rank, gave the emperor precise control over the relationship between bureaucratic status and military obligation. Unlike the feudal arrangements that dominated contemporary Europe, mansabdars held no hereditary rights to their positions. Rank was granted by the emperor and reverted to the crown upon death, creating a system of radical impermanence that concentrated loyalty upward rather than outward toward local communities.`,
  createdAt: '2025-05-21T09:00:00Z',
  shelfId: '2',
  shelfTitle: 'The Mughal Administrative Tradition',
  categorization: [{ category: history, subcategory: islamicHistory }],
  remarkCount: 4,
  searchable: true,
}

const anchorSummary2: import('../types').AnchorSummary = {
  id: 'a2',
  title: 'Religious Pluralism as Administrative Strategy',
  author: noha,
  language: { id: '1', code: 'en', name: 'English' },
  content: `Akbar's famous policy of sulh-i-kul — universal peace — is often read as evidence of personal religious syncretism. This reading, while not entirely wrong, misses the administrative logic that made the policy indispensable. The Mughal empire governed a population that was overwhelmingly Hindu, Jain, and Sikh, administered through a Persian-speaking Muslim bureaucracy, legitimized through Timurid dynastic claims, and increasingly dependent on Rajput military alliances. No single confessional framework could hold this together. Sulh-i-kul was not tolerance in the modern liberal sense — it was a calculated suspension of the question of religious truth in the domain of governance. What mattered was loyalty to the emperor, not agreement with his theology. The Rajput chieftains who formed the backbone of Mughal military expansion were neither asked to convert nor treated as second-class subjects.`,
  createdAt: '2025-05-23T11:30:00Z',
  shelfId: '2',
  shelfTitle: 'The Mughal Administrative Tradition',
  categorization: [{ category: history }, { category: politicalScience, subcategory: islamicHistory }],
  remarkCount: 7,
  searchable: true,
}

const anchorSummary3: import('../types').AnchorSummary = {
  id: 'a3',
  title: 'Aurangzeb and the Limits of Confessionalization',
  author: noha,
  language: { id: '1', code: 'en', name: 'English' },
  content: `Aurangzeb's reign is conventionally read as the moment when Mughal administrative genius collapsed under the weight of confessional rigidity. The reimposition of the jizya tax on non-Muslims in 1679, the destruction of Hindu temples, the alienation of Rajput allies — these are presented as the causes of imperial decline. This reading is too simple. Aurangzeb presided over the largest territorial expansion in Mughal history, extending the empire deep into the Deccan. The administrative problems of his reign were as much structural as ideological: the empire had simply grown too large to govern through the centralized mansabdari system. The revenue demands required to sustain Deccan campaigns outpaced the empire's fiscal capacity. The confessionalization of politics was in part a symptom of these structural pressures, not merely their cause.`,
  createdAt: '2025-05-28T14:00:00Z',
  shelfId: '2',
  shelfTitle: 'The Mughal Administrative Tradition',
  categorization: [{ category: history, subcategory: islamicHistory }],
  remarkCount: 3,
  searchable: true,
}

const MOCK_SHELF_SUMMARIES: Record<string, ShelfSummary> = {
  '2': {
    id: '2',
    author: noha,
    language: { id: '1', code: 'en', name: 'English' },
    title: 'The Mughal Administrative Tradition',
    description: `A collection of anchors examining how the Mughal empire managed its vast and diverse territories through a combination of bureaucratic innovation, religious pluralism, and strategic matrimonial alliances. This shelf traces the evolution of the mansabdari system from Akbar through Aurangzeb and asks what lessons, if any, apply to modern federal states.`,
    createdAt: '2025-05-20T08:30:00Z',
    categorization: [{ category: history }, { category: politicalScience, subcategory: islamicHistory }],
    anchorCount: 3,
    searchable: true,
  },
}

const MOCK_SHELVES: Record<string, Shelf> = {
  '2': {
    ...MOCK_SHELF_SUMMARIES['2'],
    reactionCounts: { Agree: 31, Disagree: 0, Support: 45, Inspired: 67, Curious: 19 },
    userReaction: undefined,
    subscriberCount: 89,
    isSubscribed: false,
    anchors: [anchorSummary1, anchorSummary2, anchorSummary3],
    remarks: [
      {
        id: 'rs1',
        author: { id: '00000000-0000-0000-0000-000000000001', username: 'zyad', fullname: 'Zyad Elbanna', profilePicture: undefined },
        anchor: undefined,
        shelf: MOCK_SHELF_SUMMARIES['2'],
        content: `The framing of this shelf around the tension between centralization and pluralism is exactly right. What strikes me most about the Mughal case is how the mansabdari system created a kind of portable loyalty — officials were attached to the emperor rather than to territory, which solved the problem of centrifugal feudalism but created a different vulnerability: the entire system depended on the emperor's personal capacity to maintain relationships, distribute rewards, and project authority. When that capacity weakened, there was no institutional backstop.`,
        createdAt: '2025-06-01T10:00:00Z',
        references: [],
        reactions: { Agree: 8, Disagree: 0, Support: 5, Inspired: 12, Curious: 3 },
        userReaction: { type: 'Inspired' },
        appends: [],
        replies: [],
      },
    ],
  },
}   