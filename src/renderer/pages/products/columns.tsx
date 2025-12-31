import { GridColDef } from "@mui/x-data-grid";
import { MaterialRow } from "@renderer/types/trpc";
import EditProduct from "@components/products/EditProduct";
import DeleteProductButton from "@components/products/DeleteProduct";

export const getColumns = (
  t: any,
  currentPage: number,
  pageSize: number
): GridColDef<MaterialRow>[] => [
  {
    field: "no",
    headerName: t("products.fields.no"),
    type: "number",
    align: "left",
    headerAlign: "left",
    minWidth: 50,
    flex: 0.1,
    sortable: false,
    renderCell: (params) => {
      const localIndex =
        params.api.getRowIndexRelativeToVisibleRows(params.id) ?? 0;

      return (Number(currentPage) - 1) * Number(pageSize) + localIndex + 1;
    },
  },
  {
    field: "name",
    headerName: t("products.fields.name"),
    minWidth: 150,
    flex: 1,
    resizable: true,
  },
  {
    field: "category",
    headerName: t("materials.fields.category", "Category"),
    minWidth: 120,
    flex: 0.5,
    valueGetter: (_, row) => row.category?.name || "Uncategorized",
  },
  {
    field: "INDIVIDUAL",
    headerName: t("products.fields.individual", "Individual"),
    minWidth: 100,
    flex: 0.3,
    renderCell: ({ row }) => {
      const price = (row as any).calculatedPrices?.INDIVIDUAL ?? row.basePrice ?? 0;
      return (
        <span style={{ color: "#1976d2", fontWeight: "bold" }}>
          {price.toLocaleString()}
        </span>
      );
    },
  },
  {
    field: "COLLECTOR",
    headerName: t("products.fields.collector", "Collector"),
    minWidth: 100,
    flex: 0.3,
    renderCell: ({ row }) => {
      const price = (row as any).calculatedPrices?.COLLECTOR ?? row.basePrice ?? 0;
      return (
        <span style={{ color: "#2e7d32", fontWeight: "bold" }}>
          {price.toLocaleString()}
        </span>
      );
    },
  },
  {
    field: "WHOLESALER",
    headerName: t("products.fields.whole_sale", "Wholesale"),
    minWidth: 100,
    flex: 0.3,
    renderCell: ({ row }) => {
      const price = (row as any).calculatedPrices?.WHOLESALER ?? row.basePrice ?? 0;
      return (
        <span style={{ color: "#ed6c02", fontWeight: "bold" }}>
          {price.toLocaleString()}
        </span>
      );
    },
  },
  {
    field: "sku",
    headerName: t("products.fields.sku"),
    minWidth: 120,
    flex: 0.4,
  },
  {
    field: "stock",
    headerName: t("products.fields.stock"),
    minWidth: 80,
    flex: 0.2,
    renderCell: ({ row }) => (
      <span>
        {row.currentStock ?? 0}{" "}
        <span style={{ fontSize: "0.8em", color: "#666" }}>{row.unit}</span>
      </span>
    ),
  },
    {
    field: "actions",
    headerName: t("products.fields.actions"), // Fixed translation key
    minWidth: 100, // Reduced from 120
    flex: 0.8,     // Adjusted flex for better spacing
    sortable: false,
    renderCell: ({ row }) => (
      <div className="flex gap-2">
        <EditProduct id={row.id} />
        <DeleteProductButton id={row.id} />
      </div>
    ),
  },
];
