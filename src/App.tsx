import { Router, Route } from '@solidjs/router'
import { AuthProvider } from './context/auth'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Feed from './pages/Feed'
import AnchorDetail from './pages/AnchorDetail'
import ShelfDetail from './pages/ShelfDetail'
import Profile from './pages/Profile'
import CategoryFeed from './pages/CategoryFeed'
import SubcategoryFeed from './pages/SubcategoryFeed'
import Categories from './pages/Categories'
import Bookmarks from './pages/Bookmarks'
import AnchorCreate from './pages/AnchorCreate'
import ShelfCreate from './pages/ShelfCreate'
import CategoryPicker from './pages/CategoryPicker'

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Route path="/" component={Layout}>
          <Route path="/" component={Landing} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/anchor/:id" component={AnchorDetail} />
          <Route path="/shelf/:id" component={ShelfDetail} />
          <Route path="/user/:username" component={Profile} />
          <Route path="/category/:id" component={CategoryFeed} />
          <Route path="/subcategory/:id" component={SubcategoryFeed} />
          <Route path="/categories" component={Categories} />

          <Route path="/" component={ProtectedRoute}>
            <Route path="/create/anchor/:draftId" component={AnchorCreate} />
            <Route path="/create/anchor/:draftId/categories" component={CategoryPicker} />
            <Route path="/create/shelf/:draftId" component={ShelfCreate} />
            <Route path="/create/shelf/:draftId/categories" component={CategoryPicker} />
            <Route path="/feed" component={Feed} />
            <Route path="/bookmarks" component={Bookmarks} />
          </Route>
        </Route>
      </Router>
    </AuthProvider>
  )
}