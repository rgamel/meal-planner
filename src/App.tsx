import { useUserStore } from 'app/useUserStore'
import { Footer } from 'Footer'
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
