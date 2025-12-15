import { useShow } from '@refinedev/core'
import type { Material } from '@renderer/types/models'
import { Dialog, DialogContent, Box, Typography, IconButton, Divider } from '@mui/material'
import { InfoOutlined as InfoIcon, Close as CloseIcon } from '@mui/icons-material'

type Props = {
  open: boolean
  id: string | null
  onClose: () => void
}

type MaterialWithCategory = Material & {
  category?: { name: string; description?: string | null }
}

import type React from 'react'
export default function ShowList({ open, id, onClose }: Props): React.ReactElement {
  const { query } = useShow<MaterialWithCategory>({
    resource: 'materials',
    id: id!,
    queryOptions: { enabled: Boolean(id) }
  })
  const material = query.data?.data

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 0.7, width: 400, maxWidth: '100%' } }}
    >
      <Box className="px-3 py-2 flex items-center justify-between border-b border-gray-200">
        <Box className="flex items-center gap-2">
          <InfoIcon className="text-blue-700" fontSize="small" />
          <Typography className="text-[14px] font-semibold text-blue-800">
            Material Details
          </Typography>
        </Box>
        <IconButton size="small" aria-label="Close" onClick={onClose}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      <DialogContent>
        {query.isLoading ? (
          <Box className="space-y-3">
            <Box className="h-5 bg-gray-100 rounded animate-pulse" />
            <Box className="h-5 bg-gray-100 rounded animate-pulse" />
            <Box className="h-5 bg-gray-100 rounded animate-pulse" />
          </Box>
        ) : (
          <Box className="space-y-4">
            <Box className="flex items-center justify-between">
              <Typography className="text-[12px] text-gray-500">Name</Typography>
              <Typography className="text-[13px] font-medium text-gray-900">
                {material?.name ?? '-'}
              </Typography>
            </Box>
            <Divider />
            <Box className="flex items-center justify-between">
              <Typography className="text-[12px] text-gray-500">Unit</Typography>
              <Typography className="text-[13px] text-gray-900">{material?.unit ?? '-'}</Typography>
            </Box>
            <Box className="flex items-center justify-between">
              <Typography className="text-[12px] text-gray-500">SKU</Typography>
              <Typography className="text-[13px] text-gray-900">{material?.sku ?? '-'}</Typography>
            </Box>
            <Divider />
            <Box className="flex items-center justify-between">
              <Typography className="text-[12px] text-gray-500">Category</Typography>
              <Typography className="text-[13px] text-gray-900">
                {material?.category?.name ?? '-'}
              </Typography>
            </Box>
            {material?.category?.description ? (
              <Box className="rounded bg-gray-50 border border-gray-200 p-2">
                <Typography className="text-[12px] text-gray-600">
                  {material?.category?.description}
                </Typography>
              </Box>
            ) : null}
          </Box>
        )}
      </DialogContent>
    </Dialog>
  )
}
