import type { UserSummary } from './user'
import type { Language } from './language'
import type { Categorization } from './category'
import type { ReactionCounts, UserReaction } from './reaction'
import type { AnchorSummary } from './anchor'
import type { Remark } from './remark'

export interface ShelfSummary {
  id: string
  author: UserSummary
  language?: Language
  title: string
  description: string
  createdAt: string
  categorization: Categorization
  anchorCount: number
  searchable: boolean
}

export interface Shelf extends ShelfSummary {
  // full detail page
  subscriberCount?: number  // only present when viewing own shelf
  isSubscribed?: boolean
  reactionCounts: ReactionCounts
  userReaction?: UserReaction
  anchors: AnchorSummary[]   // anchors as summaries, not full objects
  remarks: Remark[]  
}