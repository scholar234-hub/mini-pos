import { Edit } from '@mui/icons-material'
import {
  Box,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Button,
  IconButton,
  Tooltip,
  Typography,
  Divider
} from '@mui/material'
import { BaseKey, useTranslate, useList } from '@refinedev/core'
import { useForm } from '@refinedev/react-hook-form'
import { MaterialUpdateVariables } from '@renderer/types/trpc'
import React from 'react'
import { MaterialCategorySelect } from '../../components/MaterialCategorySelect'

type EditProductProps = {
  id: BaseKey
}

const EditProduct: React.FC<EditProductProps> = ({ id }) => {
  const t = useTranslate()
  const [open, setOpen] = React.useState(false)
  const { query :{data: customerTypesData} } = useList({
    resource: 'customerType',
    queryOptions: {
      enabled: open
    }
  })
  const customerTypes = customerTypesData?.data || []

  const {
    refineCore: { onFinish, query },
    register,
    handleSubmit,
    setValue,
    watch
  } = useForm<MaterialUpdateVariables & Record<string, any>>({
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
  const basePrice = watch('basePrice') || defaultValue?.basePrice || 0

  React.useEffect(() => {
    if (defaultValue && (defaultValue as any).pricing && customerTypes.length > 0) {
      customerTypes.forEach((ct: any) => {
        const pricingEntry = (defaultValue as any).pricing.find((p: any) => p.customerTypeId === ct.id)
        const fieldName = `markup_${ct.id}`
        setValue(fieldName, pricingEntry?.markupPercentage ?? ct.defaultMarkup ?? 0)
      })
    }
  }, [defaultValue, customerTypes, setValue])

  const onFinishHandler = (data: any) => {
    const pricing = customerTypes.map((ct: any) => ({
      customerTypeId: ct.id,
      markupPercentage: Number(data[`markup_${ct.id}`])
    }))

    onFinish({
      ...data,
      pricing
    })
  }

  return (
    <>
      <Tooltip title={t("actions.edit")}>
        <span>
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
        </span>
      </Tooltip>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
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
            onSubmit={handleSubmit(onFinishHandler)}
            className="flex flex-col gap-4 mt-2"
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

            <div className="flex gap-2">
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
            </div>

            <MaterialCategorySelect
              defaultValue={(defaultValue as any)?.categoryId ?? (defaultValue as any)?.category?.id ?? ''}
              {...register('categoryId')}
            />

            <TextField
              label={t('products.fields.basePrice')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('basePrice', { valueAsNumber: true })}
              defaultValue={defaultValue?.basePrice ?? 0}
              helperText="Base price for INDIVIDUAL customer"
            />

            {customerTypes.length > 0 && (
              <>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle2" color="text.secondary">
                  Customer Pricing (Markup %)
                </Typography>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {customerTypes.map((ct: any) => {
                    if (ct.name === 'INDIVIDUAL') return null

                    return (
                      <div key={ct.id} className="flex flex-col gap-1">
                        <TextField
                          label={`${ct.name} Markup %`}
                          type="number"
                          size="small"
                          fullWidth
                          variant="outlined"
                          {...register(`markup_${ct.id}`, { valueAsNumber: true })}
                          InputProps={{
                            endAdornment: <span className="text-gray-500 text-xs ml-1">%</span>
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                          Est: {Math.round(basePrice * (1 + (watch(`markup_${ct.id}`) || 0) / 100)).toLocaleString()}
                        </Typography>
                      </div>
                    )
                  })}
                </div>
              </>
            )}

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
