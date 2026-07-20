import type { AnchorSummary } from './anchor'
import type { ShelfSummary } from './shelf'
import type { Remark } from './remark'

export type FeedType = 'following' | 'categories' | 'shelves'
export type SortMode = 'latest-activity' | 'date-posted'

export type FeedItem =
  | { type: 'anchor'; data: AnchorSummary }
  | { type: 'shelf'; data: ShelfSummary }

export type ProfileFeedItem =
  | { type: 'anchor'; data: AnchorSummary }
  | { type: 'remark'; data: Remark }

export interface FeedParams {
  type: FeedType
  languageId?: string
  sort: SortMode
  seekDate?: string
  cursor?: string
  pageSize: number
}

export interface FeedPage<T> {
  items: T[]
  previousCursor?: string
  nextCursor?: string
}