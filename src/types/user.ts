import type { Language } from "./language"
export type UserTier = 'free' | 'paid'

export interface UserSummary {
  id: string
  fullname: string  
  username: string
  profilePicture?: string
}

export interface UserProfile extends UserSummary {
  cover?: string
  bio?: string
  tier: UserTier
  followerCount?: number    // only present when viewing own profile
  followingCount?: number   // only present when viewing own profile
  isFollowing?: boolean     // relative to the logged-in user
  preferredLanguages: Language[]  // ordered by preference
}