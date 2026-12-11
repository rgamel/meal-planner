import { usePlans } from 'app/hooks'
import { Button } from 'components/Button'
import { DialogTitle } from 'components/DialogTitle'
import { Input } from 'components/Input'
import { useState } from 'react'

type CreatePlanDialogProps = {
  setIsPlanDialogOpen(open: boolean): void
}

export function CreatePlanDialog({ setIsPlanDialogOpen }: CreatePlanDialogProps) {
  const [planName, setPlanName] = useState('')
  const { addNewPlan } = usePlans()

  function onNameChange(e: { target: { value: string } }) {
    setPlanName(e.target.value)
  }

  function handleClose() {
    console.log('hello world')
    setIsPlanDialogOpen(false)
  }

  function handleClick() {
    addNewPlan(planName)
    handleClose()
  }

  const canCreate = planName.trim() !== ''

  return (
    <dialog open className="w-full" onClose={handleClose} closedby="any">
      <div className="mx-6 my-4 space-y-4">
        <DialogTitle>Create Plan</DialogTitle>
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
              <Button
                className="rounded-none rounded-b-lg"
                variant="outlined"
                disabled={!canCreate}
                onClick={handleClick}
              >
                Create Meal Plan
              </Button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  )
}
