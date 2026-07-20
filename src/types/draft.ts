import type { Language } from './language'
import type { Categorization } from './category'

export interface Draft {
  id: string
  title: string
  content: string
  language: Language
  shelfId?: string
  categorization?: Categorization
  searchable: boolean
  createdAt: string
  updatedAt: string
}

export interface DraftMeta {
  used: number
  canCreateMore: boolean
}