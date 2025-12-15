// Header.tsx - Matching Your Design Exactly
import { CheckCircle } from '@mui/icons-material'
import { Box } from '@mui/material'
import LanguageSwitcher from './LanguageSwitcher'

import type React from 'react'
const Header = (): React.ReactElement => {
  return (
    <Box className="sticky top-0 z-10 h-14 bg-white border-b border-gray-200 flex items-center justify-end px-8 shrink-0">
      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Status Pill - Cash Drawer Open */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200">
          <CheckCircle className="text-sm" />
          Cash Drawer Open
        </div>

        {/* Language Switcher */}
        <LanguageSwitcher />
      </div>
    </Box>
  )
}

export default Header
