import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import { useUserStore } from 'app/useUserStore'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from './Button'

export function AuthButton() {
  const [user, signInUser, signOutUser] = useUserStore((state) => [state.user, state.signInUser, state.signOutUser])
  const displayName = user?.displayName ?? ''
  const photoUrl = user?.photoURL ?? ''
  const label = `Sign ${!user ? 'in with Google' : 'out'}`
  const nav = useNavigate()
  const btnRef = useRef(null)

  async function handleClick() {
    if (user) {
      await signOutUser()
      nav('/')
    } else {
      await signInUser()
      nav('/plans')
    }
  }

  return (
    <Popover className="relative">
      {({ close }) => (
        <>
          <PopoverButton>
            {!user ? (
              <span className="material-icons -ml-1">login</span>
            ) : (
              <img className="max-h-8 rounded-full" src={photoUrl} alt={displayName} />
            )}
          </PopoverButton>
          <PopoverPanel anchor="bottom end" className="dialog flex flex-col">
            <Button
              onClick={async () => {
                await handleClick()
                close(btnRef)
              }}
            >
              {label}
            </Button>
          </PopoverPanel>
        </>
      )}
    </Popover>
  )
}
