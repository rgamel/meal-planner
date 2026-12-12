import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { AsyncDialogProps } from 'react-dialog-async'

import { Button } from './Button'

type ConfirmationDialogProps = { message?: string }
type ConfirmationDialogResult = { confirmed: boolean }

export function ConfirmDialogAsync({
  isOpen,
  data,
  handleClose,
}: AsyncDialogProps<ConfirmationDialogProps, ConfirmationDialogResult>) {
  function onConfirm() {
    handleClose({ confirmed: true })
  }

  function onClose() {
    handleClose({ confirmed: false })
  }

  return (
    <Dialog className="relative z-50" open={isOpen} onClose={onClose}>
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel className="dialog max-w-lg space-y-4 border p-2">
          <DialogTitle className="font-bold">Are you sure?</DialogTitle>
          <Description>It&apos;s permanent.</Description>
          <p>{data.message ?? 'Are you super sure??'}</p>
          <div className="actions">
            <Button variant="text" onClick={onClose}>
              On second thought...
            </Button>
            <Button onClick={onConfirm}>I&apos;m super sure!</Button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
