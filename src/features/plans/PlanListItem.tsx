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
    <div className="post-row">
      <div className="post-title flex flex-row justify-between">
        <RouterLink to={`/plans/${id}`} className="">
          {label}
        </RouterLink>
        <button type="button" onClick={handleTogglePinned} className="text-xs">
          {/* <span className="material-symbols-outlined">{icon}</span> */}
          {icon}
        </button>
      </div>
      <div className="post-summary">{recipeNames}</div>
    </div>
  )
}
