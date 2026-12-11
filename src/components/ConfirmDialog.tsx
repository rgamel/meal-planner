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
    <dialog open={isOpen} onClose={onClose}>
      <p>{data.message ?? 'Are you super sure??'}</p>
      <Button variant="text" onClick={onClose}>
        On second thought...
      </Button>
      <Button onClick={onConfirm}>I'm super sure!</Button>
    </dialog>
  )
}
