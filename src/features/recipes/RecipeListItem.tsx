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
    <li className="flex cursor-pointer flex-row items-baseline justify-between">
      <div className="" onClick={handleChange}>
        <input type="checkbox" className="checkbox-inline" checked={checked} onChange={handleChange} />
        <span className="ml-2">{label}</span>
      </div>
      <Button onClick={onClickEdit}>
        <span className="material-icons">edit</span>
      </Button>
    </li>
  )
}
