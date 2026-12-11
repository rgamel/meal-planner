import { usePlans } from 'app/hooks'
import { IconButton } from 'components/Button'
import { ArrowBack } from 'components/icons/ArrowBack'
import { titleCase } from 'helpers'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plan as IPlan } from 'types'

import { PlanName } from './PlanNameProps'

export function PlanHeader(): JSX.Element {
  const { plans, setSelectedPlanId } = usePlans()
  const planId = useParams().id as string
  const plan = plans[planId]
  const [editingName, setEditingName] = useState(false)
  const [planName, setPlanName] = useState(titleCase(plan?.name))
  const nav = useNavigate()

  useEffect(() => {
    setSelectedPlanId(planId)
  }, [planId, setSelectedPlanId])

  function navToPlans() {
    nav('/plans')
  }

  function onInputChange(e: { target: { value: string } }) {
    const inputValue = e.target.value ?? ''
    if (inputValue.trim() === '') {
      return
    }
    setPlanName(inputValue)
  }

  return (
    <div className="align-center flex flex-row justify-around">
      {/* <Button onClick={navToPlans}>Back</Button> */}
      <IconButton className="m-2 p-2" onClick={navToPlans}>
        <ArrowBack />
      </IconButton>

      <PlanName editingName={editingName} planName={planName} onInputChange={onInputChange} />
      <ActionButton editing={editingName} setEditingName={setEditingName} plan={plan} planName={planName} />
    </div>
  )
}

function ActionButton({
  editing,
  plan,
  planName,
  setEditingName,
}: {
  plan: IPlan
  planName: string
  editing: boolean
  setEditingName(input: boolean): void
}) {
  const { updatePlan } = usePlans()

  function startEditingName() {
    setEditingName(true)
  }

  function stopEditingName() {
    updatePlan({ ...plan, name: planName })
    setEditingName(false)
  }

  const clickHandler = editing ? stopEditingName : startEditingName
  const icon = editing ? 'save' : 'edit'

  return (
    <IconButton className="" onClick={clickHandler}>
      <div className="opacity-50">
        <span className="material-icons">{icon}</span>
      </div>
    </IconButton>
  )
}
