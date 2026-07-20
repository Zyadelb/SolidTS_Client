import type { UserSummary } from './user'
import type { ReactionCounts, UserReaction } from './reaction'
import type { Append } from './append'
import type { AnchorSummary } from './anchor'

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

export interface Remark extends RemarkSummary {
    anchor?: AnchorSummary
    shelf?: ShelfEmbed
    references: RemarkSummary[]  // 0 to 3, deleted ones show as sentinel
    reactions: ReactionCounts
    userReaction?: UserReaction
    replies: Reply[]
}

export interface AnchorEmbed {
    id: string
    author: UserSummary
    content: string
    createdAt: string
    isDeleted?: boolean
}

export interface ShelfEmbed {
    id: string
    author: UserSummary
    title: string
    description: string
    createdAt: string
    isDeleted?: boolean
}