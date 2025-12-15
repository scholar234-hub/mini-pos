import React from 'react'
import { List, useDataGrid } from '@refinedev/mui'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import type { Material } from '@pos/models'

export default function MaterialsList() {
  type MaterialRow = Pick<Material, 'id' | 'name' | 'sku' | 'unit'>
  const { dataGridProps } = useDataGrid<MaterialRow>({ resource: 'materials' })

  const columns = React.useMemo<GridColDef<MaterialRow>[]>(
  () => [
    {
      field: "no",
      headerName: "No",
      type: "number",
      minWidth: 20,
      flex: 0,
      sortable: false,
      renderCell: (params) => {
        const rowIndex =
          params.api.getRowIndexRelativeToVisibleRows(params.id as string);
        return rowIndex + 1; // 1-based index
      },
    },
    { field: "name", headerName: "Name", minWidth: 60, flex: 0.2 },
    { field: "unit", headerName: "Unit", minWidth: 120, flex: 0.4 },
    { field: "sku", headerName: "ShortCut", minWidth: 120, flex: 0.4 },
  ],
  [],
);

  return (
    <List>
      <DataGrid {...dataGridProps} columns={columns}/>
    </List>
  )
}
