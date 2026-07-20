import type { UserSummary } from './user'
import type { ReactionCounts, UserReaction } from './reaction'

export interface Append {
    id: string
    author: UserSummary
    content: string
    createdAt: string
    reactions: ReactionCounts
    userReaction?: UserReaction
}