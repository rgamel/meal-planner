import { usePlans } from 'app/hooks'
import { Button, DeleteButton } from 'components/Button'
import { ConfirmDialogAsync } from 'components/ConfirmDialog'
import { isEmpty } from 'lodash/fp'
import { useCallback } from 'react'
import { useDialog } from 'react-dialog-async'
import { useNavigate } from 'react-router-dom'
import { Plan as IPlan } from 'types'

type PlanActionsProps = {
  planId: string
  plan: IPlan
}

export function PlanActions({ planId, plan }: PlanActionsProps) {
  const { setSelectedPlanId, deletePlan } = usePlans()
  const nav = useNavigate()
  const dialog = useDialog(ConfirmDialogAsync)

  const navToRecipes = useCallback(() => {
    setSelectedPlanId(planId)
    nav('/recipes')
  }, [planId, setSelectedPlanId, nav])

  const navToGroceries = useCallback(() => {
    setSelectedPlanId(planId)
    nav('/groceries')
  }, [planId, setSelectedPlanId, nav])

  const hasRecipes = !isEmpty(plan?.recipes ?? [])

  async function handleDelete() {
    const result = await dialog.open({ message: `Delete "${plan.name}"? This cannot be undone.` })
    if (result?.confirmed) {
      deletePlan(planId)
      nav('/plans')
    }
  }

  return (
    <div className="flex flex-col">
      <div className="m-4 inline-flex">
        <Button
          type="button"
          variant={!hasRecipes ? 'contained' : 'outlined'}
          className="w-full rounded-none rounded-l-md"
          onClick={navToRecipes}
        >
          Recipes
        </Button>
        <Button
          type="button"
          variant={hasRecipes ? 'contained' : 'outlined'}
          className="w-full rounded-none rounded-r-md"
          onClick={navToGroceries}
        >
          Groceries
        </Button>
      </div>
      <div className="flex justify-center">
        <DeleteButton type="button" onClick={handleDelete}>
          Delete Plan
        </DeleteButton>
      </div>
    </div>
  )
}
