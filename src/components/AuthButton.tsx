import { useUserStore } from 'app/useUserStore'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from './Button'

export function AuthButton() {
  const [user, signInUser, signOutUser] = useUserStore((state) => [state.user, state.signInUser, state.signOutUser])
  const [menuOpen, setMenuOpen] = useState(false)
  const displayName = user?.displayName ?? ''
  const photoUrl = user?.photoURL ?? ''
  const label = `Sign ${!user ? 'in with Google' : 'out'}`
  const nav = useNavigate()

  async function handleClick() {
    if (user) {
      await signOutUser()
      nav('/')
    } else {
      await signInUser()
      nav('/plans')
    }
  }

  function handleToggleUserMenu() {
    setMenuOpen((prev) => !prev)
  }

  function handleCloseUserMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="popover-trigger">
      <Button className="relative" onClick={handleToggleUserMenu}>
        {!user ? (
          <span className="material-icons -ml-1">login</span>
        ) : (
          <img className="max-h-8 rounded-full" src={photoUrl} alt={displayName} />
        )}
      </Button>

      {menuOpen && (
        <div className="popover-content">
          <Button
            className="absolute right-3 min-w-20"
            onClick={async () => {
              await handleClick()
              handleCloseUserMenu()
            }}
          >
            {label}
          </Button>
        </div>
      )}
    </div>
  )
}
