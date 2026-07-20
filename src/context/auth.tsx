import { createContext, useContext, createSignal } from 'solid-js'
import type { UserProfile } from '../types'

interface AuthState {
  user: () => UserProfile | null
  setUser: (user: UserProfile | null) => void
}

const AuthContext = createContext<AuthState>()

export function AuthProvider(props: { children: any }) {
  const [user, setUser] = createSignal<UserProfile | null>({
  id: '00000000-0000-0000-0000-000000000001',
  username: 'zyad',
  fullname: "Zyad Elbanna",
  profilePicture: undefined,
  tier: 'paid',
  followerCount: 12,
  followingCount: 8,
  isFollowing: false,
  preferredLanguages: [
  { id: '1', code: 'en', name: 'English' },
  { id: '2', code: 'ar', name: 'Arabic' },
]
})


  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {props.children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}