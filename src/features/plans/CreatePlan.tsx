import { usePlans } from 'app/hooks'
import { Button } from 'components/Button'
import { Input } from 'components/Input'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function CreatePlan() {
  const [planName, setPlanName] = useState('')
  const { addNewPlan } = usePlans()
  const nav = useNavigate()

  function onNameChange(e: { target: { value: string } }) {
    setPlanName(e.target.value)
  }

  function handleClose() {
    nav(-1)
  }

  function handleConfirm() {
    const result = addNewPlan(planName)
    nav(`/plans/${result.id}`)
  }

  const canCreate = planName.trim() !== ''

  return (
    <section className="stack flex flex-col pl-10">
      <div className="page-header">
        <h1 className="page-title">Create Plan</h1>
        <p className="intro muted">Create a new meal plan.</p>
      </div>
      <div className="flex flex-col">
        <form className="member-searchbar">
          <Input
            // id="planNameInput"
            placeholder="Type your plan's name here"
            inputClassName="member-search-input"
            value={planName}
            onChange={onNameChange}
            name="planName"
            label="Plan Name"
          />
          <div className="actions">
            <Button variant="text" onClick={handleClose}>
              Cancel
            </Button>
            <Button disabled={!canCreate} onClick={handleConfirm}>
              Create Meal Plan
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
