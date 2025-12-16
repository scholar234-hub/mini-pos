import React from 'react'
import { Button, Dialog, DialogTitle, DialogActions } from '@mui/material'
import { useDeleteMany } from '@refinedev/core'

type BulkDeleteDialogProps = {
  ids: string[]
  disabled?: boolean
  onDeleted?: () => void
}

const BulkDeleteDialog: React.FC<BulkDeleteDialogProps> = ({ ids, disabled, onDeleted }) => {
  const [open, setOpen] = React.useState(false)
  const { mutate } = useDeleteMany()

  const handleConfirm = (): void => {
    mutate(
      {
        resource: 'materials',
        ids
      },
      {
        onSuccess: () => {
          setOpen(false)
          onDeleted?.()
        }
      }
    )
  }

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        disabled={disabled || ids.length === 0}
        size="small"
        color="error"
        variant="contained"
        className="shadow-none"
      >
        Delete
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Delete {ids.length} selected materials?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button color="error" onClick={handleConfirm}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default BulkDeleteDialog
