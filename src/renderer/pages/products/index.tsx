import React from "react";
import { useDataGrid } from "@refinedev/mui";
import {
  DataGrid,
  GridRowSelectionModel,
} from "@mui/x-data-grid";
import { HttpError, useTranslate } from "@refinedev/core";
import { Box } from "@mui/material";
import { SearchBar } from "@components/SearchBar";
import { CategoryFilter } from "@components/CategoryFilter";
import ProductCreateButton from "@components/products/CreateProduct";
import BulkDeleteDialog from "@components/products/BulkDeleteDialog";
import { PurchaseOrderExport } from "@components/products/PurchaseOrderExport";
import { ImportProductButton } from "@components/products/ImportProduct";
import GlobalMarkupDialog from "@components/products/GlobalMarkupDialog";
import { MaterialVariables, MaterialRow } from "@renderer/types/trpc";
import { getColumns } from "./columns";

export default function MaterialsList(): React.ReactElement {
  const t = useTranslate();
  const [selectedCategory, setSelectedCategory] = React.useState<string>("");
  
  // Bind DataGrid to the 'materials' resource and enable simple "contains name" search
  const { dataGridProps, search, currentPage, pageSize, setFilters, filters } =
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

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setFilters([
      {
        field: "categoryId",
        operator: "eq",
        value: value || undefined,
      },
    ]);
  };

  // Grid column definitions (display + actions)
  const columns = React.useMemo(
    () => getColumns(t, Number(currentPage), Number(pageSize)),
    [t, currentPage, pageSize]
  );

  return (
    <Box className="text-[13px] p-4 bg-white h-full">
        <Box className="flex items-center justify-between mb-4">
            <Box className="flex items-center gap-2">
                <SearchBar 
                    placeholder={t("products.placeholders.search", "Search materials...")}
                    onSearch={(value) => search({ name: value })}
                    width={288}
                />
                <CategoryFilter
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    minWidth={150}
                />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <BulkDeleteDialog
                    ids={selectedRowKeys.map(String)}
                    disabled={!hasSelected}
                    onDeleted={() => setSelectedRowKeys([])}
                />
                <ImportProductButton />
                <GlobalMarkupDialog />
                <PurchaseOrderExport 
                    filters={filters}
                    selectedCategory={selectedCategory}
                />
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
            disableColumnMenu
            disableColumnFilter
            disableColumnSelector
            disableColumnSorting
            checkboxSelection
            onRowSelectionModelChange={setSelectedRowKeys}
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
            getRowId={(row) => row.id}
            sx={{
                "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f7f7f7",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#666",
                    minHeight: "40px !important",
                    maxHeight: "40px !important",
                },
                "& .MuiDataGrid-columnHeader": {
                    height: "40px !important",
                },
                "& .MuiDataGrid-cell": {
                    fontSize: "13px",
                    borderBottom: "1px solid #f0f0f0",
                },
                "& .MuiDataGrid-row:hover": {
                    backgroundColor: "#fafafa",
                },
                border: "1px solid #e0e0e0",
                borderRadius: "4px",
            }}
        />
    </Box>
  );
}
