import { AuthButton } from 'components/AuthButton'
import { Link as RouterLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="site-header">
      <div className="float-right">
        <AuthButton />
      </div>

      <div className="site-title-row">
        <h1 className="site-title-wrap">
          <RouterLink className="site-title" to="/">
            meal planner
          </RouterLink>
        </h1>
        <span className="site-tagline">rooted in meals, linked by groceries</span>
        <nav className="site-nav" aria-label="Primary">
          <RouterLink to="/plans">Plans</RouterLink>
          <RouterLink to="/recipes">Recipes</RouterLink>
          <RouterLink to="/groceries">Groceries</RouterLink>
        </nav>
      </div>
    </header>
  )
}
