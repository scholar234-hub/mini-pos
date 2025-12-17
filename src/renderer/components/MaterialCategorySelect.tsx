import React from 'react'
import { TextField, MenuItem, TextFieldProps } from '@mui/material'
import { useSelect } from '@refinedev/core'
import { MaterialCategoryVariables } from '@renderer/types/trpc'

export const MaterialCategorySelect = React.forwardRef<HTMLDivElement, TextFieldProps>((props, ref) => {
  const { options = [] } = useSelect<MaterialCategoryVariables>({
    resource: 'material-category',
    optionLabel: 'name',
    optionValue: 'id'
  })

  return (
    <TextField
      select
      label="Category"
      size="small"
      fullWidth
      variant="outlined"
      {...props}
      ref={ref}
    >
      <MenuItem value="" disabled sx={{ color: '#94a3b8' }}>
        Select category
      </MenuItem>
      {options.map((category) => (
        <MenuItem
          key={category.value}
          value={category.value}
        >
          {category.label}
        </MenuItem>
      ))}
    </TextField>
  )
})

MaterialCategorySelect.displayName = 'MaterialCategorySelect'
