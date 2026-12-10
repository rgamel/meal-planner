import { usePlans } from 'app/hooks'
import { AddFab } from 'features/groceries/AddFab'
import { isEmpty } from 'lodash/fp'
import { useState } from 'react'

import { PageTitle } from '../../components/PageTitle'
import { CreatePlanDialog } from './CreatePlanDialog'
import { PlanListItem } from './PlanListItem'
import { planNameComparator } from './utils/planNameComparator'

export default function Plans() {
  const [isPlanDialogOpen, setIsPlanDialogOpen] = useState(false)
  const { pinnedPlans, unpinnedPlans, togglePinned } = usePlans()

  return (
    <div className="pb-24">
      <PageTitle>Meal Plans</PageTitle>
      {!isEmpty(pinnedPlans) && (
        <ul className="divided-y">
          {[...pinnedPlans].sort(planNameComparator).map((plan) => (
            <PlanListItem key={plan.id} id={plan.id} name={plan.name} togglePinned={togglePinned} isPinned />
          ))}
        </ul>
      )}

      <hr />

      <ul className="divided-y">
        {[...unpinnedPlans].sort(planNameComparator).map((plan) => (
          <PlanListItem key={plan.id} id={plan.id} name={plan.name} togglePinned={togglePinned} />
        ))}
      </ul>

      <AddFab
        onClick={() => {
          setIsPlanDialogOpen(true)
        }}
      />
      {isPlanDialogOpen ? <CreatePlanDialog setIsPlanDialogOpen={setIsPlanDialogOpen} /> : null}
    </div>
  )
}
