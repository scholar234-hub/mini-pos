import { Box, Typography } from '@mui/material'
import { useTranslation } from '@refinedev/core'

const Sample = () => {
  const {translate : t} = useTranslation()
  return (
    <Box className='p-10 mt-20'>
        <Typography variant='h6'>
            {t('welcome')}
        </Typography>
    </Box>
  )
}

export default Sample
