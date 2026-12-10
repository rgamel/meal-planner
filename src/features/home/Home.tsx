import { AuthButton } from 'components/AuthButton'

export function Home() {
  return (
    <header className="site-header">
      <div className="site-title-row">
        <h1 className="site-title-wrap">
          <a className="site-title" href="/">
            meal planner
          </a>
        </h1>
        <span className="site-tagline">rooted in meals, linked by groceries</span>
        <nav className="site-nav" aria-label="Primary">
          <a href="/plans">Plans</a>
          <a href="/recipes">Recipes</a>
          <a href="/groceries">Groceries</a>
        </nav>
        <div className="">
          <AuthButton />
        </div>
      </div>
    </header>
  )
}
