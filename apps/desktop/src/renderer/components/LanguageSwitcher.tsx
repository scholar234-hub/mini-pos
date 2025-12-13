// LanguageSwitcher.tsx - Simple Toggle Button (No Dropdown)
import { FormControl, Select, MenuItem } from '@mui/material'
import { useTranslation } from '@refinedev/core'
import { useState } from 'react'

const LanguageSwitcher = () => {
  const { changeLocale, getLocale } = useTranslation()
  const [locale, setLocale] = useState(getLocale())

  const handleChange = async (value: string) => {
    await changeLocale(value)
    setLocale(value)
  }

  return (
    <FormControl size="small">
      <Select
        value={locale}
        onChange={(e) => handleChange(e.target.value as string)}
        className="hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
        sx={{
          '& .MuiSelect-select': {
            py: 1,
            px: 2,
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: 500,
            color: '#475569',
            minHeight: 'unset'
          },
          '& fieldset': { border: 'none' }
        }}
        MenuProps={{
          PaperProps: { className: 'mt-1 rounded-md shadow-lg' },
        }}
      >
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="mm">Myanmar</MenuItem>
      </Select>
    </FormControl>
  );
};

export default LanguageSwitcher;
