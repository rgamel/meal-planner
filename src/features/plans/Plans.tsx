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

      <section className="post-group">
        <h3 className="post-group-title">Pinned</h3>
        {!isEmpty(pinnedPlans) && (
          <div className="post-list mb-4">
            {[...pinnedPlans].sort(planNameComparator).map((plan) => (
              <PlanListItem key={plan.id} id={plan.id} name={plan.name} togglePinned={togglePinned} isPinned />
            ))}
          </div>
        )}
      </section>

      <section className="post-group">
        <h3 className="post-group-title">Unpinned</h3>
        <div className="post-list">
          {[...unpinnedPlans].sort(planNameComparator).map((plan) => (
            <PlanListItem key={plan.id} id={plan.id} name={plan.name} togglePinned={togglePinned} />
          ))}
        </div>
      </section>

      <AddFab
        onClick={() => {
          setIsPlanDialogOpen(true)
        }}
      />
      {isPlanDialogOpen ? <CreatePlanDialog setIsPlanDialogOpen={setIsPlanDialogOpen} /> : null}
    </div>
  )
}
