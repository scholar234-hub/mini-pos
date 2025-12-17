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
import {  MaterialVariables } from '@renderer/types/trpc'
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
  } = useForm<MaterialVariables>({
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
              label={t('products.fields.sku')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('sku')}
              defaultValue={defaultValue?.sku ?? ''}
            />

            <TextField
              label={t('products.fields.price')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('price', { valueAsNumber: true })}
              defaultValue={defaultValue?.price ?? 0}
            />

            <TextField
              select
              label={t('products.fields.currency')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('currency')}
              defaultValue={defaultValue?.currency ?? 'MMK'}
            >
                <MenuItem value="MMK">MMK</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="THB">THB</MenuItem>
                <MenuItem value="CNY">CNY</MenuItem>
            </TextField>

            <TextField
              label={t('products.fields.unit')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('unit')}
              defaultValue={defaultValue?.unit}
            />

            <MaterialCategorySelect
              defaultValue={defaultValue?.categoryId ?? ''}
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
