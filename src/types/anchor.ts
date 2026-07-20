import type { UserSummary } from './user'
import type { Language } from './language'
import type { Categorization } from './category'
import type { ReactionCounts, UserReaction } from './reaction'
import type { Remark } from './remark'
import type { Append } from './append'

export interface AnchorSummary {
  // used in feed cards and shelf listings
  id: string
  title: string
  author: UserSummary
  language?: Language
  content: string
  createdAt: string
  shelfId?: string
  shelfTitle?: string
  categorization: Categorization
  remarkCount: number
  searchable: boolean
}

export interface Anchor extends AnchorSummary {
  reactionCounts: ReactionCounts
  userReaction?: UserReaction
  insights?: {
    impressions: number
    views: number
    reactions: number
  }
  remarks: Remark[]
  appends: Append[]
}