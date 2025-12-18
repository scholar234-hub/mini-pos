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
import { HttpError, useSelect, useTranslate } from "@refinedev/core";
// MUI UI elements and icons
import {
  IconButton,
  Box,
  InputBase,
  Button,
  MenuItem,
  TextField,
} from "@mui/material";
import { Search as SearchIcon, Close as ClearIcon } from "@mui/icons-material";
import ProductCreateButton from "./CreateProduct";
import EditProduct from "./EditProduct";
import DeleteProductButton from "./DeleteProduct";
import BulkDeleteDialog from "./BulkDeleteDialog";
import { MaterialVariables, MaterialRow } from "@renderer/types/trpc";
// Button that opens the create material dialog (self-contained)

export default function MaterialsList(): React.ReactElement {
  const t = useTranslate();
  const [selectedCategory, setSelectedCategory] = React.useState<string>("");
  // Bind DataGrid to the 'materials' resource and enable simple "contains name" search
  const { dataGridProps, search, currentPage, pageSize, setFilters } =
    useDataGrid<MaterialRow, HttpError, Partial<MaterialVariables>>({
      resource: "materials",
      onSearch: (values) => [
        {
          field: "name",
          operator: "contains",
          value: values.name,
        },
        {
          field: "categoryId",
          operator: "eq",
          value: selectedCategory || undefined,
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

  const { options: categoryOptions } = useSelect({
    resource: "material-category",
    optionLabel: "name",
    optionValue: "id",
  });

  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelectedCategory(value);
    setFilters([
      {
        field: "categoryId",
        operator: "eq",
        value: value || undefined,
      },
    ]);
  };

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
  const columns: GridColDef<MaterialRow>[] = [
    {
      field: "no",
      headerName: t("products.fields.no"),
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
    {
      field: "name",
      headerName: t("products.fields.name"),
      minWidth: 60,
      flex: 0.2,
      resizable: true,
    },
    {
      field: "unit",
      headerName: t("products.fields.unit"),
      minWidth: 60,
      flex: 0.2,
    },
    {
      field: "INDIVIDUAL",
      headerName: t("products.fields.individual"),
      minWidth: 60,
      flex: 0.2,
      valueGetter: (value, row) =>
        row.prices?.find((p: any) => p.sellerType === "INDIVIDUAL")
          ?.pricePerUnit ?? "",
    },
    {
      field: "COLLECTOR",
      headerName: t("products.fields.collector"),
      minWidth: 60,
      flex: 0.2,
      valueGetter: (value, row) =>
        row.prices?.find((p: any) => p.sellerType === "COLLECTOR")
          ?.pricePerUnit ?? "",
    },
    {
      field: "WHOLESALER",
      headerName: t("products.fields.whole_sale"),
      minWidth: 60,
      flex: 0.2,
      valueGetter: (value, row) =>
        row.prices?.find((p: any) => p.sellerType === "WHOLESALER")
          ?.pricePerUnit ?? "",
    },
    {
      field: "currency",
      headerName: t("products.fields.currency"),
      minWidth: 60,
      flex: 0.2,
      valueGetter: (value, row) =>
        row.prices?.[0]?.currency ?? "MMK",
    },
    {
      field: "stock",
      headerName: t("products.fields.stock"),
      minWidth: 60,
      flex: 0.2,
      valueGetter: (value, row) => row.currentStock ?? 0,
    },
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
        <Box className="flex items-center gap-2">
          {/* Compact search bar: filters by material name via Refine's onSearch */}
          <Box className="px-2 h-8 border border-gray-200 bg-gray-100 rounded-sm flex items-center gap-2 w-72">
            <SearchIcon className="text-gray-600 text-[16px]" />
            <InputBase
              placeholder={t("products.placeholders.search")}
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
                  document.querySelector<HTMLInputElement>(
                    'input[name="name"]',
                  );
                if (input) input.value = "";
                // Clear search input and reset filter
                search({ name: "" });
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <ClearIcon fontSize="small" />
            </IconButton>
          </Box>

          <TextField
            select
            value={selectedCategory}
            onChange={handleCategoryChange}
            placeholder={t("products.placeholders.all_categories")}
            size="small"
            variant="outlined"
            SelectProps={{
              displayEmpty: true,
              renderValue: (selected) => {
                if (!selected) {
                  return (
                    <span className="text-gray-500">
                      {t("products.placeholders.all_categories")}
                    </span>
                  );
                }
                const selectedOption = categoryOptions?.find(
                  (opt) => opt.value === selected,
                );
                return selectedOption ? selectedOption.label : selected;
              },
            }}
            sx={{
              minWidth: 80,
              "& .MuiOutlinedInput-root": {
                height: "32px",
              },
            }}
          >
            <MenuItem value="">
              <span className="text-gray-500">
                {t("products.placeholders.all_categories")}
              </span>
            </MenuItem>
            {categoryOptions?.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <BulkDeleteDialog
            ids={selectedRowKeys.map(String)}
            disabled={!hasSelected}
            onDeleted={() => setSelectedRowKeys([])}
          />
          {/* Opens the create material dialog */}
          <ProductCreateButton />
        </Box>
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
        showCellVerticalBorder
        showColumnVerticalBorder
        sortingMode="server"
        filterMode="server"
        slotProps={{
          toolbar: {
            showQuickFilter: false,
            quickFilterProps: { debounceMs: 250 },
          },
        }}
      />
    </Box>
  );
}
