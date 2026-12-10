import { useCategories } from 'app/hooks'
import { titleCase } from 'helpers'
import { useNavigate } from 'react-router-dom'
import { Recipe } from 'types'

import RecipeListItem from './RecipeListItem'

type RecipeSectionProps = {
  recipes: Recipe[]
  categoryId: string
}

export function RecipeCategorySection({ recipes, categoryId }: RecipeSectionProps) {
  const { categories } = useCategories()
  const label = titleCase(categories[categoryId]?.name)
  const nav = useNavigate()

  return (
    <section className="stack">
      <details open className="post-group">
        <summary className="my-4 cursor-pointer">
          <div className="post-title inline">{label}</div>
        </summary>
        {
          <ul className="list-plain member-directory member-directory-grid">
            {recipes.map((r) => (
              <RecipeListItem key={r.id} recipe={r} editRecipe={() => nav(`${r.id}`)} />
            ))}
          </ul>
        }
      </details>
    </section>
  )
}
