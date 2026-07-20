export type ReactionType = 'Agree' | 'Disagree' | 'Support' | 'Inspired' | 'Curious'

export interface ReactionCounts {
  Agree: number
  Disagree: number
  Support: number
  Inspired: number
  Curious: number
}

export interface UserReaction {
  type?: ReactionType
  // the current logged-in user's reaction on this item
  // undefined means they haven't reacted
}