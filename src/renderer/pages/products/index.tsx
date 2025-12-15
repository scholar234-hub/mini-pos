import React from 'react'
import { useDataGrid } from '@refinedev/mui'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import type { Material } from '@renderer/types/models'
import { HttpError, useParsed } from '@refinedev/core'
import { Button, IconButton, Box, InputBase } from '@mui/material'
import {
  Search as SearchIcon,
  Close as ClearIcon,
  InfoOutlined as InfoIcon,
  Edit
} from '@mui/icons-material'
import ShowList from './showList'
import ProductCreateButton from './showCreate'

export type MaterialRow = Pick<Material, 'id' | 'name' | 'sku' | 'unit'>
export default function MaterialsList(): React.ReactElement {
  const { dataGridProps, search } = useDataGrid<MaterialRow, HttpError, Partial<MaterialRow>>({
    resource: 'materials',
    onSearch: (values) => [
      {
        field: 'name',
        operator: 'contains',
        value: values.name
      }
    ],
    filters: {
      mode: 'off'
    }
  })

  const [open, setOpen] = React.useState(false)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const { id: parsedId } = useParsed()
  const [createOpen, setCreateOpen] = React.useState(false)

  const columns: GridColDef<MaterialRow>[] = [
    {
      field: 'no',
      headerName: 'No',
      type: 'number',
      align: 'left',
      headerAlign: 'left',
      minWidth: 10,
      flex: 0,
      sortable: false,
      renderCell: (params) => {
        const rowIndex = params.api.getRowIndexRelativeToVisibleRows(params.id as string)
        return rowIndex + 1 // 1-based index
      }
    },
    { field: 'name', headerName: 'Name', minWidth: 60, flex: 0.2 },
    { field: 'unit', headerName: 'Unit', minWidth: 120, flex: 0.4 },
    { field: 'sku', headerName: 'ShortCut', minWidth: 120, flex: 0.4 },

    {
      field: 'actions',
      headerName: '',
      align: 'right',
      headerAlign: 'right',
      minWidth: 60,
      flex: 0,
      sortable: false,
      renderCell: (params) => {
        return (
          <>
            <IconButton
              size="small"
              aria-label="Edit details"
              onClick={() => {
                setSelectedId(params.row.id)
                setOpen(true)
              }}
            >
              <Edit fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              aria-label="View details"
              onClick={() => {
                setSelectedId(params.row.id)
                setOpen(true)
              }}
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </>
        )
      }
    }
  ]

  return (
    <Box className="text-[13px]">
      <Box className="flex justify-between items-center mb-2">
        <Box className="px-2 h-8 border border-gray-200 bg-gray-100 rounded-sm flex items-center gap-2 w-44">
          <SearchIcon className="text-gray-600 text-[16px]" />
          <InputBase
            placeholder="Search products by name, SKU..."
            name="name"
            className="w-full text-[13px]"
            onChange={(e) => {
              search({ name: e.target.value })
            }}
            inputProps={{ 'aria-label': 'search products' }}
          />
          <IconButton
            size="small"
            onClick={() => {
              const input = document.querySelector<HTMLInputElement>('input[name="name"]')
              if (input) input.value = ''
              search({ name: '' })
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            <ClearIcon fontSize="small" />
          </IconButton>
        </Box>
        <Button variant="contained" size="small" onClick={() => setCreateOpen(true)}>
          Create
        </Button>
      </Box>

      <ProductCreateButton open={createOpen} onClose={() => setCreateOpen(false)} />
      <DataGrid
        {...dataGridProps}
        columns={columns}
        rowHeight={38}
        disableColumnMenu
        disableColumnFilter
        disableColumnSelector
        disableColumnSorting
        disableColumnResize
        showCellVerticalBorder
        showColumnVerticalBorder
        sx={{
          fontSize: 13,
          '& .MuiDataGrid-columnHeaders': { fontSize: 12 },
          '& .MuiDataGrid-columnHeader': { display: 'flex', alignItems: 'center' },
          '& .MuiDataGrid-cell': {
            display: 'flex',
            alignItems: 'center',
            fontSize: 13,
            py: 0.5,
            borderRight: '1px solid #e5e7eb'
          },
          '& .MuiDataGrid-columnSeparator': { visibility: 'visible', color: '#e5e7eb' },
          '& .MuiDataGrid-cell:focus': { outline: 'none' },
          '& .MuiDataGrid-cell:focus-within': { outline: 'none' },
          '& .MuiDataGrid-columnHeader:focus': { outline: 'none' },
          '& .MuiDataGrid-columnHeader:focus-within': { outline: 'none' },
          '& .MuiDataGrid-columnHeaderTitle': { fontSize: 12 }
        }}
      />
      <ShowList
        open={open}
        id={selectedId ?? (parsedId as string | null)}
        onClose={() => {
          setOpen(false)
          setSelectedId(null)
        }}
      />
    </Box>
  )
}
