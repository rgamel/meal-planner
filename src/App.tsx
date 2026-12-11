import { useUserStore } from 'app/useUserStore'
import { Footer } from 'components/Footer'
import { Outlet } from 'react-router-dom'

export default function App() {
  const { user } = useUserStore()
  return (
    <main className="container">
      <Header />
      {user && <Outlet />}
      <Footer />
    </main>
  )
}
