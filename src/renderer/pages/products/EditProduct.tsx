import { Edit } from '@mui/icons-material' // Changed from EditNote to Edit
import {
  Box,
  MenuItem,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Button,
  IconButton
} from '@mui/material'
import { BaseKey, useSelect } from '@refinedev/core'
import { useForm } from '@refinedev/react-hook-form'
import { MaterialCategoryVariables, MaterialVariables } from '@renderer/types/trpc'
import React from 'react'

type EditProductProps = {
  id: BaseKey
}

const EditProduct: React.FC<EditProductProps> = ({ id }) => {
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
        message: 'Failed to edit material',
        description: 'Invalid Input',
        type: 'error'
      }),
      successNotification: () => ({
        message: 'Successfully edited material',
        description: 'Material updated successfully',
        type: 'success'
      })
    }
  })

  const { options = [] } = useSelect<MaterialCategoryVariables>({
    resource: 'material-category',
    optionLabel: 'name',
    optionValue: 'id'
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
        <DialogTitle sx={{ fontSize: '1.125rem', fontWeight: 600, pb: 1, pt: 3, px: 3 }}>
          Edit Material
        </DialogTitle>

        <DialogContent sx={{ px: 3, pb: 2 }}>
          <DialogContentText sx={{ fontSize: '0.8125rem', color: '#64748b', mb: 3 }}>
            Update material details below and choose a category.
          </DialogContentText>

          <Box
            component="form"
            onSubmit={handleSubmit(onFinish)}
            className="space-y-3"
            id="material-edit-form"
          >
            <TextField
              label="Material Name"
              size="small"
              fullWidth
              variant="outlined"
              {...register('name')}
              defaultValue={defaultValue?.name}
              sx={{
                '& .MuiInputLabel-root': { fontSize: '0.8125rem' },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '3px',
                  bgcolor: '#f8fafc',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#94a3b8' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiOutlinedInput-input': {
                  py: 0.875,
                  fontSize: '0.8125rem'
                }
              }}
            />

            <TextField
              label="SKU (Optional)"
              size="small"
              fullWidth
              variant="outlined"
              {...register('sku')}
              defaultValue={defaultValue?.sku ?? ''}
              sx={{
                '& .MuiInputLabel-root': { fontSize: '0.8125rem' },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '3px',
                  bgcolor: '#f8fafc',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#94a3b8' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiOutlinedInput-input': {
                  py: 0.875,
                  fontSize: '0.8125rem'
                }
              }}
            />

            <TextField
              label="Unit"
              size="small"
              fullWidth
              variant="outlined"
              {...register('unit')}
              defaultValue={defaultValue?.unit}
              sx={{
                '& .MuiInputLabel-root': { fontSize: '0.8125rem' },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '3px',
                  bgcolor: '#f8fafc',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#94a3b8' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiOutlinedInput-input': {
                  py: 0.875,
                  fontSize: '0.8125rem'
                }
              }}
            />

            <TextField
              select
              label="Category"
              size="small"
              fullWidth
              variant="outlined"
              defaultValue={defaultValue?.categoryId ?? ''}
              {...register('categoryId')}
              sx={{
                '& .MuiInputLabel-root': { fontSize: '0.8125rem' },
                '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '3px',
                  bgcolor: '#f8fafc',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#94a3b8' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                },
                '& .MuiSelect-select': {
                  py: 0.875,
                  fontSize: '0.8125rem'
                }
              }}
            >
              <MenuItem value="" disabled sx={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                Select category
              </MenuItem>
              {options.map((category) => (
                <MenuItem
                  key={category.value}
                  value={category.value}
                  sx={{ fontSize: '0.8125rem' }}
                >
                  {category.label}
                </MenuItem>
              ))}
            </TextField>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, gap: 1.5, bgcolor: '#f8fafc' }}>
          <Button
            onClick={() => setOpen(false)}
            sx={{
              textTransform: 'none',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: '#64748b',
              px: 2.5,
              py: 0.75,
              borderRadius: '3px',
              '&:hover': { bgcolor: '#e2e8f0' }
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="material-edit-form"
            variant="contained"
            sx={{
              textTransform: 'none',
              fontSize: '0.8125rem',
              fontWeight: 600,
              bgcolor: '#2563eb',
              px: 3,
              py: 0.75,
              borderRadius: '3px',
              boxShadow: 'none',
              '&:hover': {
                bgcolor: '#1d4ed8',
                boxShadow: 'none'
              }
            }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default EditProduct
