import type { AnchorSummary } from './anchor'
import type { Remark } from './remark'

export type BookmarkTargetType = 'anchor' | 'remark'

export interface Bookmark {
  id: string
  targetType: BookmarkTargetType
  createdAt: string
  anchor?: AnchorSummary
  remark?: Remark
}

export interface BookmarkMeta {
  used: number
  limit: number
}