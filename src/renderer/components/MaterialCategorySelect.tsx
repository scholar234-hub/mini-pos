import React from 'react'
import { TextField, MenuItem, TextFieldProps } from '@mui/material'
import { useSelect } from '@refinedev/core'
import { CategoryRow } from '@renderer/types/trpc'

export type MaterialCategorySelectProps = TextFieldProps & {
  showAll?: boolean
}

export const MaterialCategorySelect = React.forwardRef<HTMLDivElement, MaterialCategorySelectProps>((props, ref) => {
  const { showAll, placeholder, ...rest } = props
  const { options = [] } = useSelect<CategoryRow>({
    resource: 'material-category',
    optionLabel: (item) => item.name,
    optionValue: (item) => item.id
  })

  return (
    <TextField
      select
      label="Category"
      size="small"
      fullWidth
      variant="outlined"
      {...rest}
      ref={ref}
    >
      <MenuItem value="" disabled={!showAll} sx={{ color: '#94a3b8' }}>
        {placeholder || (showAll ? "All Categories" : "Select category")}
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
