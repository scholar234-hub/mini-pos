import * as React from 'react'
import {
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  MenuItem
} from '@mui/material'
import { useForm } from '@refinedev/react-hook-form'
import { useSelect } from '@refinedev/core'
import type { Material, MaterialCategory } from '@renderer/types/models'

type MaterialCreateForm = Pick<Material, 'name' | 'sku' | 'unit'> & {
  categoryId: string
}

export default function ProductCreateButton(): React.ReactElement {
  const [open, setOpen] = React.useState(false)

  const {
    refineCore: { onFinish },
    register,
    handleSubmit,
    reset
  } = useForm<MaterialCreateForm>({
    refineCoreProps: {
      resource: 'materials',
      action: 'create',
      onMutationSuccess: () => {
        reset()
        setOpen(false)
      },
      errorNotification: () => ({
        message: 'Failed to create material',
        description: 'Invalid Input',
        type: 'error'
      }),
      successNotification: () => ({
        message: 'Successfully created material',
        description: 'Materials created successfully',
        type: 'success'
      })
    }
  })

  const { options = [] } = useSelect<MaterialCategory>({
    resource: 'material-category',
    optionLabel: 'name',
    optionValue: 'id'
  })

  return (
    <>
      <Button
        variant="contained"
        size="small"
        onClick={() => setOpen(true)}
        sx={{
          bgcolor: '#2563eb', // equivalent to bg-blue-600
          borderRadius: '3px',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.8125rem',
          px: 2,
          py: 0.5,
          boxShadow: 'none', // no shadow
          '&:hover': {
            bgcolor: '#1d4ed8',
            boxShadow: 'none'
          }
        }}
      >
        Create
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: '3px', // small corner
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
            m: { xs: 2, sm: 4 }
          }
        }}
      >
        <DialogTitle sx={{ fontSize: '1.125rem', fontWeight: 600, pb: 1, pt: 3, px: 3 }}>
          Create Material
        </DialogTitle>

        <DialogContent sx={{ px: 3, pb: 2 }}>
          <DialogContentText sx={{ fontSize: '0.8125rem', color: '#64748b', mb: 3 }}>
            Add a new material with name, unit, SKU, and category.
          </DialogContentText>

          <form onSubmit={handleSubmit(onFinish)} className="space-y-3" id="material-create-form">
            <TextField
              label="Material Name"
              placeholder="e.g., Steel Plate"
              size="small"
              fullWidth
              variant="outlined"
              {...register('name')}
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
              placeholder="e.g., kg, pcs"
              size="small"
              fullWidth
              variant="outlined"
              {...register('unit')}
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
              placeholder="e.g., STL-001"
              size="small"
              fullWidth
              variant="outlined"
              {...register('sku')}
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
              defaultValue=""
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
          </form>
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
            form="material-create-form"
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
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
