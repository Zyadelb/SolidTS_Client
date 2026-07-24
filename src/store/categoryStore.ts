import { createStore } from 'solid-js/store'
import type { Category } from '../types'

interface CategoryStoreState {
  categories: Record<string, Category>
  loaded: boolean
  loading: boolean
  error: string | undefined
}

const [store, setStore] = createStore<CategoryStoreState>({
  categories: {},
  loaded: false,
  loading: false,
  error: undefined,
})

// TODO: replace with real API call
async function fetchAllCategoriesFromApi(): Promise<Category[]> {
  return Object.values(MOCK_CATEGORIES)
}

export function getAllCategories() {
  if (!store.loaded && !store.loading) {
    loadCategories()
  }
  return () => Object.values(store.categories)
}

export function getCategory(categoryId: string) {
  if (!store.loaded && !store.loading) {
    loadCategories()
  }
  return () => store.categories[categoryId]
}

export function isCategoriesLoading() {
  return () => store.loading
}

export function getCategoriesError() {
  return () => store.error
}

async function loadCategories() {
  setStore('loading', true)
  setStore('error', undefined)

  try {
    const categories = await fetchAllCategoriesFromApi()
    categories.forEach(c => setStore('categories', c.id, c))
    setStore('loaded', true)
  } catch {
    setStore('error', 'fetch_failed')
  } finally {
    setStore('loading', false)
  }
}

// ─── Mock backing data ──────────────────────────────────────

const MOCK_CATEGORIES: Record<string, Category> = {
  c1: {
    id: 'c1',
    name: 'Philosophy',
    icon: 'landmark',
    subscriberCount: 1200,
    isSubscribed: true,
    subcategories: [
      { id: 's1', categoryId: 'c1', name: 'Political Philosophy', subscriberCount: 340, subscriptionState: 'inherited', parentCategoryName: 'Philosophy' },
      { id: 's4', categoryId: 'c1', name: 'Philosophy of Mind', subscriberCount: 210, subscriptionState: 'excluded', parentCategoryName: 'Philosophy' },
      { id: 's5', categoryId: 'c1', name: 'Ethics', subscriberCount: 480, subscriptionState: 'inherited', parentCategoryName: 'Philosophy' },
    ],
  },
  c2: {
    id: 'c2',
    name: 'History',
    icon: 'book',
    subscriberCount: 2400,
    isSubscribed: false,
    subcategories: [
      { id: 's2', categoryId: 'c2', name: 'Islamic History', subscriberCount: 560, subscriptionState: 'direct' },
      { id: 's6', categoryId: 'c2', name: 'Ancient History', subscriberCount: 890 },
    ],
  },
  c4: {
    id: 'c4',
    name: 'Physics',
    icon: 'flask',
    subscriberCount: 3100,
    isSubscribed: true,
    subcategories: [
      { id: 's3', categoryId: 'c4', name: 'Quantum Mechanics', subscriberCount: 890 },
    ],
  },
}