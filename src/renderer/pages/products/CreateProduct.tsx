import * as React from 'react'
import {
  Button,
  TextField,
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

            {/* Prices for each seller type */}
            <input type="hidden" value="INDIVIDUAL" {...register('prices.0.sellerType')} />
            <TextField
              label={t('products.fields.individual')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('prices.0.pricePerUnit', { valueAsNumber: true })}
            />

            <input type="hidden" value="COLLECTOR" {...register('prices.1.sellerType')} />
            <TextField
              label={t('products.fields.collector')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('prices.1.pricePerUnit', { valueAsNumber: true })}
            />

            <input type="hidden" value="WHOLESALER" {...register('prices.2.sellerType')} />
            <TextField
              label={t('products.fields.whole_sale')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('prices.2.pricePerUnit', { valueAsNumber: true })}
            />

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
