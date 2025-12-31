import React from "react";
import { Button } from "@mui/material";
import { FileDownload } from "@mui/icons-material";
import { useTranslate, useExport, CrudFilters } from "@refinedev/core";
import { MaterialRow } from "@renderer/types/trpc";

interface PurchaseOrderExportProps {
  filters: CrudFilters;
  selectedCategory: string;
}

export const PurchaseOrderExport: React.FC<PurchaseOrderExportProps> = ({
  filters,
}) => {
  const t = useTranslate();

  const { triggerExport, isLoading } = useExport<MaterialRow>({
    resource: "materials",
    filters: filters,
    mapData: (item) => {
      return {
        [t("products.fields.no", "No")]: item.id,
        [t("products.fields.name", "Name")]: item.name,
        [t("materials.fields.category", "Category")]:
          item.category?.name || "Uncategorized",
        [t("products.fields.basePrice", "Base Price")]: item.basePrice ?? 0,
        [t("products.fields.stock", "Stock")]: item.currentStock ?? 0,
        [t("products.fields.unit", "Unit")]: item.unit,
      };
    },
  });

  return (
    <Button
      variant="outlined"
      size="small"
      startIcon={<FileDownload />}
      onClick={() => triggerExport()}
      disabled={isLoading}
      sx={{ height: "32px" }}
    >
      {t("products.actions.export", "Export CSV")}
    </Button>
  );
};
