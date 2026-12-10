import { titleCase } from 'helpers'
import { Link as RouterLink } from 'react-router-dom'

import { useRecipeNames } from './hooks/useRecipeNames'

interface PlanListItemProps {
  id: string
  name: string
  togglePinned: (id: string) => void
  isPinned?: boolean
}

export function PlanListItem({ id, name, togglePinned, isPinned }: PlanListItemProps) {
  const recipeNames = useRecipeNames(id)

  function handleTogglePinned() {
    togglePinned(id)
  }

  const label = titleCase(name)
  const icon = isPinned ? 'keep_off' : 'keep'

  return (
    <div className="post-row flex justify-between">
      <div key={id}>
        <RouterLink to={`/plans/${id}`}>
          <h3 className="post-title">{label}</h3>
        </RouterLink>
        <p className="mt-1 text-sm leading-5">{recipeNames}</p>
      </div>

      <button type="button" onClick={handleTogglePinned}>
        <div className="-mt-6">
          <span className="material-symbols-outlined opacity-50">{icon}</span>
        </div>
      </button>
    </div>
  )
}
