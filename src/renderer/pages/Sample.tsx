import { Box, Typography } from '@mui/material'
import { useTranslation } from '@refinedev/core'

import type React from 'react'
const Sample = (): React.ReactElement => {
  const { translate: t } = useTranslation()
  return (
    <Box className="p-10 mt-20">
      <Typography variant="h6">{t('header.subtitle')}</Typography>
    </Box>
  )
}

export default Sample
