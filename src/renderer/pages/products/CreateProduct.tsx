import * as React from 'react'
import {
  Button,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText
} from '@mui/material'
import { useForm } from '@refinedev/react-hook-form'
import { useTranslate } from '@refinedev/core'
import {  MaterialVariables } from '@renderer/types/trpc'
import { MaterialCategorySelect } from '@components/MaterialCategorySelect'

export default function ProductCreateButton(): React.ReactElement {
  const t = useTranslate()
  const [open, setOpen] = React.useState(false)

  const {
    refineCore: { onFinish },
    register,
    handleSubmit,
    reset
  } = useForm<MaterialVariables>({
    refineCoreProps: {
      resource: 'materials',
      action: 'create',
      onMutationSuccess: () => {
        reset()
        setOpen(false)
      },
      errorNotification: () => ({
        message: t('products.dialogs.create.error'),
        description: t('products.dialogs.create.error_desc'),
        type: 'error'
      }),
      successNotification: () => ({
        message: t('products.dialogs.create.success'),
        description: t('products.dialogs.create.success_desc'),
        type: 'success'
      })
    }
  })

  return (
    <>
      <Button
        variant="contained"
        size="small"
        onClick={() => setOpen(true)}
      >
        {t('products.actions.create')}
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: '3px',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
            m: { xs: 2, sm: 4 }
          }
        }}
      >
        <DialogTitle>
          {t('products.dialogs.create.title')}
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            {t('products.dialogs.create.subtitle')}
          </DialogContentText>

          <form onSubmit={handleSubmit(onFinish)} className="space-y-3" id="material-create-form">
            <TextField
              label={t('products.fields.name')}
              placeholder={t('products.placeholders.name')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('name')}
            />

            <TextField
              label={t('products.fields.unit')}
              placeholder={t('products.placeholders.unit')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('unit')}
            />

            <TextField
              label={t('products.fields.sku')}
              placeholder={t('products.placeholders.sku')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('sku')}
            />

            <TextField
              label={t('products.fields.price')}
              placeholder={t('products.placeholders.price')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('price', { valueAsNumber: true })}
            />

            <TextField
              select
              label={t('products.fields.currency')}
              defaultValue="MMK"
              size="small"
              fullWidth
              variant="outlined"
              {...register('currency')}
            >
                <MenuItem value="MMK">MMK</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="THB">THB</MenuItem>
                <MenuItem value="CNY">CNY</MenuItem>
            </TextField>

            <MaterialCategorySelect
              defaultValue=""
              {...register('categoryId')}
            />
          </form>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpen(false)}
          >
            {t('products.actions.cancel')}
          </Button>
          <Button
            type="submit"
            form="material-create-form"
            variant="contained"
          >
            {t('products.actions.create')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
