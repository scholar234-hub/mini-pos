import React from 'react'
import { useDataGrid } from '@refinedev/mui'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import type { Material } from '@pos/models'
import { HttpError, useParsed } from '@refinedev/core'
import {  IconButton, Box, InputBase } from '@mui/material'
import { Search as SearchIcon, Close as ClearIcon, InfoOutlined as InfoIcon } from '@mui/icons-material'
import ShowList from './showList'

export default function MaterialsList() {
  type MaterialRow = Pick<Material, 'id' | 'name' | 'sku' | 'unit'>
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

  const columns = React.useMemo<GridColDef<MaterialRow>[]>(
    () => [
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
        renderCell: (params) => (
          <IconButton
            size="small"
            aria-label="View details"
            className='mb-2'
            onClick={() => { setSelectedId(params.row.id); setOpen(true); }}
          >
            <InfoIcon fontSize="small" />
          </IconButton>
        )
      }
    ],
    []
  )

  const [open, setOpen] = React.useState(false)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const { id: parsedId } = useParsed()

  return (
    <Box className="text-[13px]">
      <Box className="mb-2 px-2 h-8 border border-gray-200 bg-gray-100 rounded-sm flex items-center gap-2 w-44">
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
      <DataGrid
        {...dataGridProps}
        columns={columns}
        rowHeight={38}
        columnHeaderHeight={36}
        disableColumnMenu
        disableColumnFilter
        disableColumnSelector
        showCellVerticalBorder
        disableColumnSorting
        showColumnVerticalBorder
        sx={{
          fontSize: 13,
          '& .MuiDataGrid-columnHeaders': { fontSize: 12 },
          '& .MuiDataGrid-cell': { fontSize: 13, py: 0.5, borderRight: '1px solid #e5e7eb' },
          '& .MuiDataGrid-columnSeparator': { visibility: 'visible', color: '#e5e7eb' },
          '& .MuiDataGrid-cell:focus': { outline: 'none' },
          '& .MuiDataGrid-cell:focus-within': { outline: 'none' },
          '& .MuiDataGrid-columnHeader:focus': { outline: 'none' },
          '& .MuiDataGrid-columnHeader:focus-within': { outline: 'none' },
          '& .MuiDataGrid-columnHeaderTitle': { fontSize: 12 }
        }}
      />
      <ShowList open={open} id={selectedId ?? (parsedId as string | null)} onClose={() => { setOpen(false); setSelectedId(null); }} />
    </Box>
  )
}
