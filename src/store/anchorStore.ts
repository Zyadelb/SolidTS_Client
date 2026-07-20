import { createStore } from 'solid-js/store'
import type { Anchor, AnchorSummary, ReactionType } from '../types'

interface AnchorStoreState {
  anchors: Record<string, Anchor>
  summaries: Record<string, AnchorSummary>
  loading: Record<string, boolean>
  errors: Record<string, string | undefined>
}

const [store, setStore] = createStore<AnchorStoreState>({
  anchors: {},
  summaries: {},
  loading: {},
  errors: {},
})

// TODO: replace with real API call
async function fetchAnchorFromApi(anchorId: string): Promise<Anchor | null> {
  return MOCK_ANCHORS[anchorId] ?? null
}

// TODO: replace with real API call
async function fetchAnchorSummariesFromApi(): Promise<AnchorSummary[]> {
  return Object.values(MOCK_ANCHOR_SUMMARIES)
}

export function getAnchor(anchorId: string) {
  if (!store.anchors[anchorId] && !store.loading[anchorId]) {
    loadAnchor(anchorId)
  }
  return () => store.anchors[anchorId]
}

export function isAnchorLoading(anchorId: string) {
  return () => store.loading[anchorId] ?? false
}

export function getAnchorError(anchorId: string) {
  return () => store.errors[anchorId]
}

async function loadAnchor(anchorId: string) {
  setStore('loading', anchorId, true)
  setStore('errors', anchorId, undefined)

  try {
    const anchor = await fetchAnchorFromApi(anchorId)
    if (anchor) {
      setStore('anchors', anchorId, anchor)
    } else {
      setStore('errors', anchorId, 'not_found')
    }
  } catch {
    setStore('errors', anchorId, 'fetch_failed')
  } finally {
    setStore('loading', anchorId, false)
  }
}

let summariesLoaded = false

export function getAllAnchorSummaries() {
  if (!summariesLoaded) {
    summariesLoaded = true
    loadAllSummaries()
  }
  return () => Object.values(store.summaries)
}

async function loadAllSummaries() {
  const summaries = await fetchAnchorSummariesFromApi()
  summaries.forEach(s => setStore('summaries', s.id, s))
}

export function updateAnchorReaction(anchorId: string, type: ReactionType) {
  const anchor = store.anchors[anchorId]
  if (!anchor) return
  setStore('anchors', anchorId, 'userReaction', { type })
  setStore('anchors', anchorId, 'reactionCounts', type, (c) => c + 1)
}

export function updateAnchorAppendReaction(anchorId: string, appendId: string, type: ReactionType) {
  const anchor = store.anchors[anchorId]
  if (!anchor) return
  const appendIndex = anchor.appends.findIndex(a => a.id === appendId)
  if (appendIndex === -1) return
  setStore('anchors', anchorId, 'appends', appendIndex, 'userReaction', { type })
  setStore('anchors', anchorId, 'appends', appendIndex, 'reactions', type, (c) => c + 1)
}

// ─── Mock backing data ──────────────────────────────────────

const zyad = { id: '00000000-0000-0000-0000-000000000001', username: 'zyad', fullname: 'Zyad Elbanna', profilePicture: undefined }
const noha = { id: 'u2', username: 'Noha', fullname: 'Noha Salah', profilePicture: undefined }
const marcus = { id: 'u3', username: 'marcus', fullname: 'Marcus Albert', profilePicture: undefined }

const philosophy = { id: 'c1', name: 'Philosophy', icon: 'landmark', subscriberCount: 1200, isSubscribed: true, subcategories: [] }
const politicalPhilosophy = { id: 's1', categoryId: 'c1', name: 'Political Philosophy', subscriberCount: 340 }
const physics = { id: 'c4', name: 'Physics', icon: 'flask', subscriberCount: 3100, isSubscribed: false, subcategories: [] }
const quantumMechanics = { id: 's3', categoryId: 'c4', name: 'Quantum Mechanics', subscriberCount: 890 }


const MOCK_ANCHOR_SUMMARIES: Record<string, AnchorSummary> = {
  '1': {
    id: '1',
    title: 'The question of institutional legitimacy',
    author: zyad,
    language: { id: '1', code: 'en', name: 'English' },
    content: `The question of institutional legitimacy is not merely procedural. When we ask whether a government has the right to govern, we are asking something deeper than whether it won an election or inherited a throne. We are asking whether the relationship between the governed and the governing is one that rational agents could endorse on reflection. Rousseau understood this, even if his answer was unsatisfying. The general will is not the will of all — it is something that emerges from deliberation, from the confrontation of perspectives, from the friction of genuine disagreement resolved through reason rather than force. What Mirror attempts to do, in its small way, is create the conditions for that friction.`,
    createdAt: '2025-06-01T10:00:00Z',
    shelfId: undefined,
    categorization: [{ category: philosophy, subcategory: politicalPhilosophy }],
    remarkCount: 6,
    searchable: true,
  },
  '3': {
    id: '3',
    title: 'Quantum nonlocality',
    author: marcus,
    language: { id: '1', code: 'en', name: 'English' },
    content: `Quantum nonlocality is frequently misunderstood as implying faster-than-light communication. It does not. What Bell's theorem demonstrates is that no local hidden variable theory can reproduce the predictions of quantum mechanics. The correlations between entangled particles are real, but they cannot be used to transmit information because the outcomes on each side are individually random. It is only when you compare results — which requires a classical channel — that the correlation becomes apparent. The universe is nonlocal in the sense that distant events are correlated in ways that cannot be explained by shared prior causes, but this nonlocality is curiously impotent when it comes to signaling.`,
    createdAt: '2025-06-03T14:20:00Z',
    shelfId: '99',
    shelfTitle: 'Quantum Mechanics',
    categorization: [{ category: physics, subcategory: quantumMechanics }],
    remarkCount: 11,
    searchable: true,
  },
}

const anchor1Summary = MOCK_ANCHOR_SUMMARIES['1']

const MOCK_ANCHORS: Record<string, Anchor> = {
  '1': {
    ...MOCK_ANCHOR_SUMMARIES['1'],
    reactionCounts: { Agree: 14, Disagree: 2, Support: 8, Inspired: 22, Curious: 5 },
    userReaction: { type: 'Inspired' },
    insights: { impressions: 234, views: 89, reactions: 51 },
    appends: [
      {
        id: 'ap1',
        author: zyad,
        content: `I want to add one clarification to the third condition — revisability. I do not mean that institutions should change whenever a sufficiently loud argument is made. Stability is itself a value, and the coordination benefits of settled expectations are real. What I mean is that there must be a genuine mechanism by which well-reasoned arguments can, over time, produce institutional change. The difference between a revisable institution and an unstable one is the quality of the process, not the frequency of the outcome.`,
        createdAt: '2025-06-03T09:15:00Z',
        reactions: { Agree: 8, Disagree: 0, Support: 5, Inspired: 11, Curious: 2 },
        userReaction: undefined,
      },
    ],
    remarks: [
      {
        id: 'r1',
        author: noha,
        anchor: anchor1Summary,
        content: `The Kantian framing here is useful but I think it understates the role of power in shaping what counts as a "good reason" in deliberative contexts. Habermas assumes an ideal speech situation that simply does not exist. When we say that reasons must be able to be contested, we need to ask: contested by whom, in what forums, with what resources? The epistemic condition you describe is necessary but not sufficient — access to reasons is worthless without the capacity to evaluate and respond to them, and that capacity is radically unequally distributed.`,
        createdAt: '2025-06-02T14:30:00Z',
        references: [],
        reactions: { Agree: 9, Disagree: 1, Support: 4, Inspired: 7, Curious: 3 },
        userReaction: undefined,
        appends: [],
        replies: [
          {
            id: 'rep1',
            author: zyad,
            content: `This is exactly right, and it is the objection I find most difficult to answer. My tentative response is that the ideal speech situation functions as a regulative ideal rather than a description — we evaluate actual institutions by how far they deviate from it, not by whether they achieve it.`,
            createdAt: '2025-06-02T16:00:00Z',
            reactions: { Agree: 5, Disagree: 0, Support: 2, Inspired: 4, Curious: 1 },
            userReaction: undefined,
          },
        ],
      },
      {
        id: 'r2',
        author: marcus,
        anchor: anchor1Summary,
        content: `The distinction between legitimacy and stability deserves more attention than it gets here. You gesture at it when you mention coordination problems and manufactured consent, but I think the relationship is more interesting than either Chomsky or Gramsci allows. Stable illegitimate institutions are not merely stable — they actively produce the conditions of their own legitimation over time. This is not just hegemony in the ideological sense but something more structural: the way that habituation and path dependence generate genuine endorsement, not merely the appearance of it.`,
        createdAt: '2025-06-04T11:00:00Z',
        references: [
          {
            id: 'r1',
            author: noha,
            content: `The Kantian framing here is useful but I think it understates the role of power in shaping what counts as a "good reason" in deliberative contexts. Habermas assumes an ideal speech situation that simply does not exist. When we say that reasons must be able to be contested, we need to ask: contested by whom, in what forums, with what resources? The epistemic condition you describe is necessary but not sufficient — access to reasons is worthless without the capacity to evaluate and respond to them, and that capacity is radically unequally distributed.`,
            createdAt: '2025-06-02T14:30:00Z',
            appends: [],
          },
        ],
        reactions: { Agree: 12, Disagree: 0, Support: 6, Inspired: 15, Curious: 8 },
        userReaction: { type: 'Inspired' },
        appends: [],
        replies: [],
      },
    ],
  },
}