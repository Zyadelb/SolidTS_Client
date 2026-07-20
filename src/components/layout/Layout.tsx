import type { RouteSectionProps } from '@solidjs/router'
import { useLocation } from '@solidjs/router'
import TopBar from './TopBar'
import NavigationTabs from './NavigationTabs'
import FloatingCreate from './FloatingCreate'

export default function Layout(props: RouteSectionProps) {
  const location = useLocation()

  const showTabs = () =>
    location.pathname === '/feed' ||
    location.pathname === '/categories'

  const showCreate = () =>
    location.pathname !== '/login' &&
    location.pathname !== '/register' &&
    location.pathname !== '/' &&
    !location.pathname.startsWith('/settings')

  return (
    <div>
      <TopBar />
      {showTabs() && <NavigationTabs />}
      {props.children}
      {showCreate() && <FloatingCreate />}
    </div>
  )
}