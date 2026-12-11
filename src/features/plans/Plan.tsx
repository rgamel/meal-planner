import { usePlans } from 'app/hooks'
import { isEmpty } from 'lodash/fp'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

import { EmptyPlanMessage } from './EmptyPlanMessage'
import { PlanActions } from './PlanActions'
import { PlanHeader } from './PlanHeader'
import { PlanItem } from './PlanItem'

export default function Plan(): JSX.Element {
  const planId = useParams().id as string
  const { plans, setSelectedPlanId } = usePlans()

  const plan = plans[planId]
  const hasRecipes = !isEmpty(plan?.recipes ?? [])

  useEffect(() => {
    setSelectedPlanId(planId)
  }, [planId, setSelectedPlanId])

  return (
    <>
      <PlanHeader />
      {hasRecipes ? (
        (plan?.recipes || []).map((recipeWithQuantity: { id: string; quantity: string }) => (
          <PlanItem recipeWithQuantity={recipeWithQuantity} key={recipeWithQuantity.id} planId={planId} />
        ))
      ) : (
        <EmptyPlanMessage />
      )}
      <PlanActions planId={planId} plan={plan} />
    </>
  )
}
