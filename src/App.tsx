import { useUserStore } from 'app/useUserStore'
import { Footer } from 'components/Footer'
import { Header } from 'components/Header'
import { DialogOutlet } from 'react-dialog-async'
import { Outlet } from 'react-router-dom'

export default function App() {
  const { user } = useUserStore()
  return (
    <main className="container">
      <Header />
      {user && <Outlet />}
      <Footer />
      <DialogOutlet />
    </main>
  )
}
