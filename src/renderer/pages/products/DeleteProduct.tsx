import React from 'react'
import { IconButton, Dialog, DialogTitle, DialogActions, Button } from '@mui/material'
import { DeleteOutline } from '@mui/icons-material'
import { useDelete } from '@refinedev/core'

const DeleteProductButton: React.FC<{ id: string }> = ({ id }) => {
  const [open, setOpen] = React.useState(false)
  const { mutate: deleteOne } = useDelete()

  const handleConfirm = (): void => {
    deleteOne({
      resource: 'materials',
      id
    })
    setOpen(false)
  }

  return (
    <>
      <IconButton size="small" aria-label="Delete" onClick={() => setOpen(true)}>
        <DeleteOutline className="text-red-500" fontSize="small" />
      </IconButton>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Delete this material?</DialogTitle>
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

export default DeleteProductButton
