import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { usePlans } from 'app/hooks'
import { Button } from 'components/Button'
// import { DialogTitle } from 'components/DialogTitle'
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
    setIsPlanDialogOpen(false)
  }

  function handleConfirm() {
    addNewPlan(planName)
    handleClose()
  }

  const canCreate = planName.trim() !== ''

  return (
    <Dialog open onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel className="confirm-dialog max-w-lg space-y-4 border p-12">
          <DialogTitle>Create Plan</DialogTitle>
          <Description>Create a new meal plan.</Description>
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
        </DialogPanel>
      </div>
    </Dialog>
  )
}
