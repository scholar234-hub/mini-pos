import * as React from 'react'
import {
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Typography,
  Divider
} from '@mui/material'
import { useForm } from '@refinedev/react-hook-form'
import { useTranslate, useList } from '@refinedev/core'
import { MaterialVariables } from '@renderer/types/trpc'
import { MaterialCategorySelect } from '@components/MaterialCategorySelect'

export default function ProductCreateButton(): React.ReactElement {
  const t = useTranslate()
  const [open, setOpen] = React.useState(false)

  // Fetch customer types for dynamic pricing fields
  const { query: { data: customerTypesData } } = useList({
    resource: 'customerType',
    queryOptions: {
      enabled: open
    }
  })
  const customerTypes = customerTypesData?.data || []

  const {
    refineCore: { onFinish },
    register,
    handleSubmit,
    reset,
    watch
  } = useForm<MaterialVariables & Record<string, any>>({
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

  // Watch basePrice for real-time calculations
  const basePrice = watch('basePrice') || 0

  const onFinishHandler = (data: any) => {
    // Construct pricing array from dynamic form fields
    const pricing = customerTypes.map((ct: any) => {
      // Use the entered value or fallback to default markup
      const enteredMarkup = data[`markup_${ct.id}`]
      const markupPercentage = enteredMarkup !== undefined && enteredMarkup !== null && !isNaN(enteredMarkup)
        ? Number(enteredMarkup) 
        : (ct.defaultMarkup || 0)

      return {
        customerTypeId: ct.id,
        markupPercentage
      }
    })

    onFinish({
      ...data,
      pricing
    })
  }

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
          {t('products.dialogs.create.title')}
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            {t('products.dialogs.create.subtitle')}
          </DialogContentText>

          <form onSubmit={handleSubmit(onFinishHandler)} className="flex flex-col gap-4 mt-2" id="material-create-form">
            <TextField
              label={t('products.fields.name')}
              placeholder={t('products.placeholders.name')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('name')}
            />

            <div className="flex gap-2">
              <TextField
                label={t('products.fields.unit')}
                placeholder={t('products.placeholders.unit')}
                size="small"
                fullWidth
                variant="outlined"
                {...register('unit')}
              />

              <TextField
                label={t('products.fields.currentStock')}
                type="number"
                size="small"
                fullWidth
                variant="outlined"
                {...register('currentStock', { valueAsNumber: true })}
                defaultValue={0}
              />

              <TextField
                label={t('products.fields.sku')}
                placeholder={t('products.placeholders.sku')}
                size="small"
                fullWidth
                variant="outlined"
                {...register('sku')}
              />
            </div>

            <MaterialCategorySelect
              defaultValue=""
              {...register('categoryId')}
            />

            <TextField
              label={t('products.fields.basePrice')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('basePrice', { valueAsNumber: true })}
              defaultValue={0}
              helperText="Base price for INDIVIDUAL customer"
            />

            {/* Dynamic Customer Pricing Section (Editable for Create) */}
            {customerTypes.length > 0 && (
              <>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle2" color="text.secondary">
                  Customer Pricing (Markup %)
                </Typography>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {customerTypes
                    .filter((ct: any) => ct.name !== "INDIVIDUAL") // Exclude INDIVIDUAL
                    .map((ct: any) => {
                    // Set default value from global markup
                    const defaultMarkup = ct.defaultMarkup || 0
                    
                    return (
                      <div key={ct.id} className="flex flex-col gap-1">
                        <TextField
                          label={`${ct.name} Markup %`}
                          type="number"
                          size="small"
                          fullWidth
                          variant="outlined"
                          {...register(`markup_${ct.id}`, { valueAsNumber: true })}
                          defaultValue={defaultMarkup}
                          InputProps={{
                            endAdornment: <span className="text-gray-500 text-xs ml-1">%</span>
                          }}
                        />
                        {/* Real-time price estimation display */}
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                          Est: {Math.round(basePrice * (1 + (watch(`markup_${ct.id}`) ?? defaultMarkup) / 100)).toLocaleString()}
                        </Typography>
                      </div>
                    )
                  })}
                </div>
              </>
            )}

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
