export type SubcategorySubscriptionState = 'direct' | 'inherited' | 'excluded'

export interface Subcategory {
  id: string
  categoryId: string
  name: string
  icon?: string
  subscriberCount: number
  subscriptionState?: SubcategorySubscriptionState
  parentCategoryName?: string
}

export interface Category {
  id: string
  name: string
  icon?: string
  subcategories: Subcategory[]
  subscriberCount: number
  isSubscribed?: boolean
}

export type CategoryPick =
  | { category: Category; subcategory?: undefined }
  | { category: Category; subcategory: Subcategory }

export type Categorization =
  | [ CategoryPick ]
  | [ CategoryPick, CategoryPick ]