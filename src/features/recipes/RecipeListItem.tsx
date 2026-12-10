import { useSelectedRecipes } from 'app/hooks'
import { Button } from 'components/Button'
import { Recipe } from 'types'

import { titleCase } from '../../helpers'

type RecipeListItemProps = {
  recipe: Recipe
  editRecipe: (recipe: Recipe) => void
}

export default function RecipeListItem({ recipe, editRecipe }: RecipeListItemProps) {
  const label = titleCase(recipe.name)
  const { selectedRecipes, handleSelectRecipe } = useSelectedRecipes()
  const checked = selectedRecipes.map((sr) => sr.id).includes(recipe.id)

  function handleChange() {
    handleSelectRecipe(recipe.id)
  }

  function onClickEdit() {
    editRecipe(recipe)
  }

  return (
    <li className="flex flex-row justify-between">
      <div className="flex flex-row items-center">
        <input type="checkbox" className="mr-2 min-h-4 min-w-4" checked={checked} onChange={handleChange} />
        <div className="text-md">{label}</div>
      </div>
      <Button onClick={onClickEdit}>
        <span className="material-icons">edit</span>
      </Button>
    </li>
  )
}
