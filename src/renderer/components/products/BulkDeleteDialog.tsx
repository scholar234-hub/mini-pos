import React from 'react'
import { Button, Dialog, DialogTitle, DialogActions } from '@mui/material'
import { useDeleteMany, useTranslate } from '@refinedev/core'

type BulkDeleteDialogProps = {
  ids: string[]
  disabled?: boolean
  onDeleted?: () => void
  resource?: string
}

const BulkDeleteDialog: React.FC<BulkDeleteDialogProps> = ({ ids, disabled, onDeleted, resource = 'materials' }) => {
  const t = useTranslate()
  const [open, setOpen] = React.useState(false)
  const { mutate } = useDeleteMany()

  const handleConfirm = (): void => {
    mutate(
      {
        resource,
        ids,
        successNotification: () => ({
          message: t('products.dialogs.delete.success'),
          description: t('products.dialogs.delete.success_desc'),
          type: 'success',
          key: `bulk-delete-materials-${Date.now()}`
        })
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
        {t('products.actions.bulk_delete')}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{t('products.dialogs.delete.bulk_title', { count: ids.length })}</DialogTitle>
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

export default BulkDeleteDialog
