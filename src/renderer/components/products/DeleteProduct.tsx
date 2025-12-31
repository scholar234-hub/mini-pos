import React from 'react'
import { IconButton, Dialog, DialogTitle, DialogActions, Button } from '@mui/material'
import { DeleteOutline } from '@mui/icons-material'
import { useDelete, useTranslate } from '@refinedev/core'

const DeleteProductButton: React.FC<{ id: string }> = ({ id }) => {
  const t = useTranslate()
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
      <IconButton size="small" aria-label={t('products.actions.delete')} onClick={() => setOpen(true)}>
        <DeleteOutline className="text-red-500" fontSize="small" />
      </IconButton>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{t('products.dialogs.delete.title')}</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>{t('products.actions.cancel')}</Button>
          <Button color="error" onClick={handleConfirm}>
            {t('products.actions.delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default DeleteProductButton
