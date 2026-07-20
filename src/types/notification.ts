import type { UserSummary } from './user'

export type NotificationType =
  | 'remark_on_anchor'
  | 'reply_on_remark'
  | 'append_on_reacted_anchor'
  | 'append_on_replied_remark'
  | 'new_follower'
  | 'shelf_subscription'
  | 'reaction_on_content'
  | 'remark_referenced'

export interface Notification {
  id: string
  type: NotificationType
  actor: UserSummary
  targetId?: string
  targetType?: string
  read: boolean
  createdAt: string
}