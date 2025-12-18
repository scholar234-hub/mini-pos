import { Edit } from '@mui/icons-material' // Changed from EditNote to Edit
import {
  Box,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Button,
  IconButton
} from '@mui/material'
import { BaseKey, useTranslate } from '@refinedev/core'
import { useForm } from '@refinedev/react-hook-form'
import {  MaterialUpdateVariables } from '@renderer/types/trpc'
import React from 'react'
import { MaterialCategorySelect } from '../../components/MaterialCategorySelect'

type EditProductProps = {
  id: BaseKey
}

const EditProduct: React.FC<EditProductProps> = ({ id }) => {
  const t = useTranslate()
  const [open, setOpen] = React.useState(false)
  const {
    refineCore: { onFinish, query },
    register,
    handleSubmit
  } = useForm<MaterialUpdateVariables>({
    refineCoreProps: {
      resource: 'materials',
      action: 'edit',
      id,
      onMutationSuccess: () => {
        setOpen(false)
      },
      errorNotification: () => ({
        message: t('products.dialogs.edit.error'),
        description: t('products.dialogs.edit.error_desc'),
        type: 'error'
      }),
      successNotification: () => ({
        message: t('products.dialogs.edit.success'),
        description: t('products.dialogs.edit.success_desc'),
        type: 'success'
      })
    }
  })

  const defaultValue = query?.data?.data

  return (
    <>
      <IconButton
        onClick={() => setOpen(true)}
        sx={{
          color: 'black',
          borderRadius: '3px',
          p: 0.75,
          boxShadow: 'none'
        }}
      >
        <Edit fontSize="small" />
      </IconButton>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: '6px',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
            m: { xs: 2, sm: 4 }
          }
        }}
      >
        <DialogTitle>
          {t('products.dialogs.edit.title')}
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            {t('products.dialogs.edit.subtitle')}
          </DialogContentText>

          <Box
            component="form"
            onSubmit={handleSubmit(onFinish)}
            className="space-y-3"
            id="material-edit-form"
          >
            <TextField
              label={t('products.fields.name')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('name')}
              defaultValue={defaultValue?.name}
            />

            <TextField
              label={t('products.fields.unit')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('unit')}
              defaultValue={defaultValue?.unit}
            />

            <TextField
              label={t('products.fields.sku')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('sku')}
              defaultValue={defaultValue?.sku ?? ''}
            />

            <input type="hidden" value="INDIVIDUAL" {...register('prices.0.sellerType')} />
            <TextField
              label={t('products.fields.individual')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('prices.0.pricePerUnit', { valueAsNumber: true })}
              defaultValue={defaultValue?.prices?.find((p: any) => p.sellerType === 'INDIVIDUAL')?.pricePerUnit ?? ''}
            />

            <input type="hidden" value="COLLECTOR" {...register('prices.1.sellerType')} />
            <TextField
              label={t('products.fields.collector')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('prices.1.pricePerUnit', { valueAsNumber: true })}
              defaultValue={defaultValue?.prices?.find((p: any) => p.sellerType === 'COLLECTOR')?.pricePerUnit ?? ''}
            />

            <input type="hidden" value="WHOLESALER" {...register('prices.2.sellerType')} />
            <TextField
              label={t('products.fields.whole_sale')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('prices.2.pricePerUnit', { valueAsNumber: true })}
              defaultValue={defaultValue?.prices?.find((p: any) => p.sellerType === 'WHOLESALER')?.pricePerUnit ?? ''}
            />

            <MaterialCategorySelect
              defaultValue={(defaultValue as any)?.categoryId ?? (defaultValue as any)?.category?.id ?? ''}
              {...register('categoryId')}
            />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpen(false)}
          >
            {t('products.actions.cancel')}
          </Button>
          <Button
            type="submit"
            form="material-edit-form"
            variant="contained"
          >
            {t('products.actions.save')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default EditProduct
