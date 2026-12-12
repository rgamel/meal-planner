import { usePlans } from 'app/hooks'
import { AddFab } from 'features/groceries/AddFab'
import { isEmpty, sortBy } from 'lodash/fp'
import { useNavigate } from 'react-router-dom'
import { Plan } from 'types'

import { PageTitle } from '../../components/PageTitle'
import { PlanListItem } from './PlanListItem'

export default function Plans() {
  const { pinnedPlans, unpinnedPlans, togglePinned } = usePlans()
  const nav = useNavigate()

  return (
    <div className="pb-24">
      <section className="stack">
        <PageTitle>Meal Plans</PageTitle>
        <PlanGroup
          planGroup={pinnedPlans}
          emptyMessage="No pinned plans found."
          groupTitle="Pinned"
          togglePinned={togglePinned}
        />
        <PlanGroup
          planGroup={unpinnedPlans}
          emptyMessage="No unpinned plans found."
          groupTitle="Unpinned"
          togglePinned={togglePinned}
        />

        <AddFab
          onClick={() => {
            nav('new')
          }}
        />
      </section>
    </div>
  )
}

interface PlanGroupProps {
  planGroup: Plan[]
  groupTitle: string
  emptyMessage: string
  togglePinned: (id: string) => void
}

function PlanGroup({ planGroup, groupTitle, emptyMessage, togglePinned }: Readonly<PlanGroupProps>) {
  const empty = isEmpty(planGroup)
  const sorted = sortBy('name', planGroup)

  return (
    <section className="post-group">
      <h3 className="post-group-title">{groupTitle}</h3>
      <div className="post-list">
        {empty
          ? emptyMessage
          : sorted.map((plan) => (
              <PlanListItem key={plan.id} id={plan.id} name={plan.name} togglePinned={togglePinned} isPinned />
            ))}
      </div>
    </section>
  )
}
