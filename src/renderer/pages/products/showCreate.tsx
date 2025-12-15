import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Stack,
  FormControl,
  InputLabel,
  NativeSelect,
  IconButton
} from '@mui/material'
import { Close as CloseIcon } from '@mui/icons-material'
import { useForm } from '@refinedev/react-hook-form'
import type { Material, MaterialCategory } from '@renderer/types/models'
import { useList } from '@refinedev/core'

type MaterialCreateForm = Pick<Material, 'name' | 'sku' | 'unit'> & { categoryId: string }

import type React from 'react'
const ProductCreateButton = ({
  open,
  onClose
}: {
  open: boolean
  onClose: () => void
}): React.ReactElement => {
  const {
    refineCore: { onFinish },
    register,
    handleSubmit
  } = useForm<MaterialCreateForm>({
    refineCoreProps: {
      resource: 'materials',
      action: 'create',
      onMutationSuccess: () => {
        onClose()
      }
    }
  })

  const { result } = useList<MaterialCategory>({
    resource: 'material-category'
  })

  const categories = result.data ?? []

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="text-[14px] font-semibold flex items-center justify-between">
        Create Material
        <IconButton aria-label="Close" size="small" onClick={onClose}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit(onFinish)}>
          <Stack spacing={2}>
            <TextField label="Name" size="small" fullWidth {...register('name')} />
            <TextField label="Unit" size="small" fullWidth {...register('unit')} />
            <TextField label="SKU" size="small" fullWidth {...register('sku')} />
            <FormControl>
              <InputLabel variant="standard" htmlFor="material-category">
                Category
              </InputLabel>
              <NativeSelect
                defaultValue={categories[0]?.id ?? ''}
                {...register('categoryId')}
                inputProps={{
                  id: 'material-category'
                }}
              >
                {categories.map((category) => (
                  <option key={category.name} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </NativeSelect>
            </FormControl>
            <Button type="submit" variant="contained" size="small">
              Submit
            </Button>
          </Stack>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default ProductCreateButton
