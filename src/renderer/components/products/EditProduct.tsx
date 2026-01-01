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

/**
 * Props for the EditProduct component
 * @property {BaseKey} id - The unique identifier of the product (material) to edit
 */
type EditProductProps = {
  id: BaseKey
}

/**
 * EditProduct Component
 * 
 * A modal-based component for editing existing product details.
 * It handles fetching the product data, managing the form state,
 * and submitting updates including dynamic customer pricing markups.
 */
const EditProduct: React.FC<EditProductProps> = ({ id }) => {
  const t = useTranslate()
  const [open, setOpen] = React.useState(false)

  // Fetch available customer types to generate pricing fields dynamically
  const { query: { data: customerTypesData } } = useList({
    resource: 'customerType',
    queryOptions: {
      enabled: open // Only fetch when the dialog is open
    }
  })
  const customerTypes = customerTypesData?.data || []

  // Initialize the form with Refine's useForm hook for edit mode
  // This handles fetching the existing record data automatically
  const {
    refineCore: { onFinish, query },
    register,
    handleSubmit,
    watch,
    reset,
    getValues
  } = useForm<MaterialUpdateVariables & Record<string, any>>({
    refineCoreProps: {
      resource: 'materials',
      action: 'edit',
      id,
      queryOptions: {
        enabled: open
      },
      onMutationSuccess: () => {
        setOpen(false) // Close dialog on successful update
      },
      invalidates: ['list', 'many', 'detail'],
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

  // Get the existing data fetched by useForm
  const defaultValue = query?.data?.data

  // Watch basePrice to calculate estimated prices in real-time
  const basePrice = watch('basePrice') || defaultValue?.basePrice || 0

  /**
   * Effect to populate form fields with existing data.
   * Uses reset() to properly initialize all form fields at once.
   * This includes mapping the nested 'pricing' array to flat form fields
   * for each customer type (e.g., markup_CUSTOMER_TYPE_ID).
   */
  React.useEffect(() => {
    if (defaultValue && customerTypes.length > 0) {
      const formValues: any = {
        name: defaultValue.name,
        unit: defaultValue.unit,
        sku: defaultValue.sku ?? '',
        categoryId: (defaultValue as any)?.categoryId ?? (defaultValue as any)?.category?.id ?? '',
        basePrice: defaultValue.basePrice ?? 0,
      }

      // Add markup fields for each customer type
      customerTypes.forEach((ct: any) => {
        const pricingEntry = (defaultValue as any).pricing?.find(
          (p: any) => String(p.customerTypeId) === String(ct.id)
        )
        formValues[`markup_${ct.id}`] = pricingEntry?.markupPercentage ?? ct.defaultMarkup ?? 0
      })

      reset(formValues) // Reset form with all values at once
    }
  }, [defaultValue, customerTypes, reset])

  /**
   * Form submission handler
   * Reconstructs the 'pricing' array from the flat form fields before sending to the API.
   */
  const onFinishHandler = (data: any) => {
    // Merge data from handleSubmit with current form values to ensure we catch everything
    // especially for dynamic fields which might be tricky with RHF sometimes
    const formValues = { ...data, ...getValues() }
    console.log('Form data submitted:', formValues)

    const pricing = customerTypes
      .filter((ct: any) => ct.name !== 'INDIVIDUAL') // Filter out INDIVIDUAL
      .map((ct: any) => {
        const key = `markup_${ct.id}`
        // Check both data object and formValues
        const rawValue = formValues[key] !== undefined ? formValues[key] : data[key]
        
        // Safe number parsing
        const markupPercentage = rawValue !== undefined && rawValue !== '' 
          ? Number(rawValue) 
          : 0

        return {
          customerTypeId: String(ct.id),
          markupPercentage: isNaN(markupPercentage) ? 0 : markupPercentage
        }
      })

    console.log('Pricing array to submit:', pricing)

    const submitData = {
      id: String(id),
      name: data.name,
      unit: data.unit,
      sku: data.sku,
      categoryId: data.categoryId,
      basePrice: Number(data.basePrice) || 0,
      pricing
    }

    console.log('Final submit data:', submitData)

    onFinish(submitData)
  }

  return (
    <>
      {/* Trigger Button */}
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

      {/* Edit Dialog */}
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
            {/* Basic Information Fields */}
            <TextField
              label={t('products.fields.name')}
              size="small"
              fullWidth
              variant="outlined"
              {...register('name')}
            />

            <div className="flex gap-2">
              <TextField
                label={t('products.fields.unit')}
                size="small"
                fullWidth
                variant="outlined"
                {...register('unit')}
              />

              <TextField
                label={t('products.fields.sku')}
                size="small"
                fullWidth
                variant="outlined"
                {...register('sku')}
              />
            </div>

            <MaterialCategorySelect
              {...register('categoryId')}
            />

            <TextField
              label={t('products.fields.basePrice')}
              type="number"
              size="small"
              fullWidth
              variant="outlined"
              {...register('basePrice')}
              defaultValue={defaultValue?.basePrice ?? 0}
              helperText="Base price for INDIVIDUAL customer"
            />

            {/* Dynamic Customer Pricing Section */}
            {customerTypes.length > 0 && (
              <>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle2" color="text.secondary">
                  Customer Pricing (Markup %)
                </Typography>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {customerTypes.map((ct: any) => {
                    // Skip INDIVIDUAL type as it uses basePrice directly
                    if (ct.name === 'INDIVIDUAL') return null

                    const markupValue = watch(`markup_${ct.id}`) || 0

                    return (
                      <div key={ct.id} className="flex flex-col gap-1">
                        <TextField
                          label={`${ct.name} Markup %`}
                          type="number"
                          size="small"
                          fullWidth
                          variant="outlined"
                          {...register(`markup_${ct.id}`)}
                          InputProps={{
                            endAdornment: <span className="text-gray-500 text-xs ml-1">%</span>
                          }}
                        />
                        {/* Real-time price estimation display */}
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                          Est: {Math.round(basePrice * (1 + (markupValue / 100))).toLocaleString()}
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