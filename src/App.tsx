import { useUserStore } from 'app/useUserStore'
import { Home } from 'features/home/Home'
import { Outlet } from 'react-router-dom'

export default function App() {
  const { user } = useUserStore()
  return (
    <main className="container">
      <Home />
      {user && <Outlet />}
      <Footer />
    </main>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <nav className="footer-list">
          <a target="_blank" href="https://console.firebase.google.com/project/mealplanner-ddb4f/overview">
            Admin
          </a>
        </nav>
      </div>
    </footer>
  )
}
