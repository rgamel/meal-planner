import { AuthButton } from 'components/AuthButton'
import Plans from 'features/plans/Plans'
//
// export function Home() {
//   return (
//     <section className="pt-20 text-center">
//       <PageTitle>Grocery Planner</PageTitle>
//       <div className="m-8 rounded-sm border-1 border-t-4 border-b-4 border-t-gray-100 border-b-gray-300 bg-gray-200 p-20">
//         <AuthButton />
//       </div>
//     </section>
//   )
// }
//

export function Home() {
  return (
    <main className="container">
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
      <Plans />
    </main>
  )
}
