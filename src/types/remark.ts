import type { UserSummary } from './user'
import type { ReactionCounts, UserReaction } from './reaction'
import type { Append } from './append'
import type { AnchorSummary } from './anchor'
import type { ShelfSummary } from './shelf'

export interface Reply {
    id: string
    author: UserSummary
    content: string
    createdAt: string
    reactions: ReactionCounts
    userReaction?: UserReaction
}

export interface RemarkSummary {
    id: string
    author: UserSummary
    appends: Append[]
    createdAt: string
    content: string
}

export type Remark = RemarkSummary & (
    | { context: 'anchor'; anchor?: AnchorSummary; shelf?: never }
    | { context: 'shelf'; shelf?: ShelfSummary; anchor?: never }
) & {
    references: RemarkSummary[]
    reactions: ReactionCounts
    userReaction?: UserReaction
    replies: Reply[]
}