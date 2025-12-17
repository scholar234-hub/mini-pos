// Materials list page: shows a grid of materials with search, multi-select delete, and create dialog
import React from "react";
// Refine MUI hook to wire DataGrid with server-side data and search
import { useDataGrid } from "@refinedev/mui";
// MUI X DataGrid for tabular display
import {
  DataGrid,
  GridColDef,
  GridRowSelectionModel,
  GridPaginationModel,
  GridCallbackDetails,
} from "@mui/x-data-grid";
// App model types
// Refine core: error type and bulk delete mutation
import { HttpError } from "@refinedev/core";
// MUI UI elements and icons
import { IconButton, Box, InputBase } from "@mui/material";
import { Search as SearchIcon, Close as ClearIcon } from "@mui/icons-material";
import ProductCreateButton from "./CreateProduct";
import EditProduct from "./EditProduct";
import DeleteProductButton from "./DeleteProduct";
import BulkDeleteDialog from "./BulkDeleteDialog";
import { MaterialVariables } from "@renderer/types/trpc";
// Button that opens the create material dialog (self-contained)

export default function MaterialsList(): React.ReactElement {
  // Bind DataGrid to the 'materials' resource and enable simple "contains name" search
  const { dataGridProps, search, currentPage, pageSize } = useDataGrid<
    MaterialVariables,
    HttpError,
    Partial<MaterialVariables>
  >({
    resource: "materials",
    onSearch: (values) => [
      {
        field: "name",
        operator: "contains",
        value: values.name,
      },
    ],
    filters: {
      mode: "server",
    },
    pagination: {
      mode: "server",
      currentPage: 1,
      pageSize: 10,
    },
  });

  // Track selected rows for bulk deletion (DataGrid's selection model is an array of row IDs)
  const [selectedRowKeys, setSelectedRowKeys] =
    React.useState<GridRowSelectionModel>([]);

  // True when at least one row is selected
  const hasSelected = selectedRowKeys.length > 0;

  const { rowCount, paginationModel, onPaginationModelChange } =
    dataGridProps as {
      rowCount: number;
      paginationModel: GridPaginationModel;
      onPaginationModelChange: (
        model: GridPaginationModel,
        details: GridCallbackDetails<"pagination">,
      ) => void;
    };

  // pagination

  // Grid column definitions (display + actions)
  const columns: GridColDef<MaterialVariables>[] = [
    {
      field: "no",
      headerName: "No",
      type: "number",
      align: "left",
      headerAlign: "left",
      minWidth: 10,
      flex: 0,
      sortable: false,
      renderCell: (params) => {
        // params.api.getRowIndexRelativeToVisibleRows(params.id) gives 0-based index on current page
        const localIndex =
          params.api.getRowIndexRelativeToVisibleRows(params.id) ?? 0;

        return (Number(currentPage) - 1) * Number(pageSize) + localIndex + 1;
      },
    },
    { field: "name", headerName: "Name", minWidth: 60, flex: 0.2 },
    { field: "unit", headerName: "Unit", minWidth: 120, flex: 0.4 },
    { field: "sku", headerName: "ShortCut", minWidth: 120, flex: 0.4 },

    {
      field: "actions",
      headerName: "",
      align: "right",
      headerAlign: "right",
      minWidth: 60,
      flex: 0,
      sortable: false,
      renderCell: (params) => {
        return (
          <>
            <EditProduct id={params.id} />
            <DeleteProductButton id={params.id as string} />
          </>
        );
      },
    },
  ];

  return (
    <Box className="text-[13px]">
      <Box className="flex justify-between items-center mb-2">
        {/* Compact search bar: filters by material name via Refine's onSearch */}
        <Box className="px-2 h-8 border border-gray-200 bg-gray-100 rounded-sm flex items-center gap-2 w-44">
          <SearchIcon className="text-gray-600 text-[16px]" />
          <InputBase
            placeholder="Search products by name, SKU..."
            name="name"
            className="w-full text-[13px]"
            onChange={(e) => {
              // Trigger "contains name" search
              search({ name: e.target.value });
            }}
            inputProps={{ "aria-label": "search products" }}
          />
          <IconButton
            size="small"
            onClick={() => {
              const input =
                document.querySelector<HTMLInputElement>('input[name="name"]');
              if (input) input.value = "";
              // Clear search input and reset filter
              search({ name: "" });
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            <ClearIcon fontSize="small" />
          </IconButton>
        </Box>
        {/* Bulk delete button: enabled only when rows are selected */}
        <BulkDeleteDialog
          ids={selectedRowKeys.map(String)}
          disabled={!hasSelected}
          onDeleted={() => setSelectedRowKeys([])}
        />
        {/* Opens the create material dialog */}
        <ProductCreateButton />
      </Box>

      <DataGrid
        {...dataGridProps}
        columns={columns}
        rowHeight={38}
        paginationMode="server"
        pagination
        pageSizeOptions={[10, 25, 50]}
        rowCount={rowCount}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        disableColumnMenu
        disableColumnFilter
        disableColumnSelector
        disableColumnSorting
        // Enable checkbox selection and control it with local state for bulk actions
        checkboxSelection
        onRowSelectionModelChange={(newSelectionMode) => {
          setSelectedRowKeys(newSelectionMode);
        }}
        rowSelectionModel={selectedRowKeys}
        disableColumnResize
        showCellVerticalBorder
        showColumnVerticalBorder
        sortingMode="server"
        filterMode="server"
        slotProps={{
          toolbar: {
            showQuickFilter: false,
            quickFilterProps: { debounceMs: 250},
          },
        }}
        sx={{
          fontSize: 13,
          "& .MuiDataGrid-columnHeaders": { fontSize: 12 },
          "& .MuiDataGrid-columnHeader": {
            display: "flex",
            alignItems: "center",
          },
          "& .MuiDataGrid-cell": {
            display: "flex",
            alignItems: "center",
            fontSize: 13,
            py: 0.5,
            borderRight: "1px solid #e5e7eb",
          },
          "& .MuiDataGrid-columnSeparator": {
            visibility: "visible",
            color: "#e5e7eb",
          },
          "& .MuiDataGrid-cell:focus": { outline: "none" },
          "& .MuiDataGrid-cell:focus-within": { outline: "none" },
          "& .MuiDataGrid-columnHeader:focus": { outline: "none" },
          "& .MuiDataGrid-columnHeader:focus-within": { outline: "none" },
          "& .MuiDataGrid-columnHeaderTitle": { fontSize: 12 },
        }}
      />
    </Box>
  );
}
