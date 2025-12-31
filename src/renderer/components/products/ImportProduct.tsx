import React from "react";
import { Button } from "@mui/material";
import { FileDownload, FileUpload as FileUploadIcon } from "@mui/icons-material";
import { useTranslate, useImport, useSelect, useNotification } from "@refinedev/core";
import { MaterialVariables } from "@renderer/types/trpc";

export const ImportProductButton: React.FC = () => {
  const t = useTranslate();
  const { open } = useNotification();
  
  // Fetch categories to map name -> id
  const { options: categoryOptions } = useSelect({
    resource: "material-category",
    optionLabel: "name",
    optionValue: "id",
  });

  const { inputProps, isLoading } = useImport<MaterialVariables>({
    resource: "materials",
    batchSize: 100, // Optional: adjust batch size
    onFinish: (result) => {
      const successCount = result?.succeeded?.length || 0;
      const errorCount = result?.errored?.length || 0;

      if (successCount > 0) {
        open?.({
          message: t("products.notifications.importSuccess"),
          type: "success",
          description: t("products.notifications.importSuccessDesc", { count: successCount }),
        });
      }

      if (errorCount > 0) {
        open?.({
          message: t("products.notifications.importError"),
          type: "error",
          description: t("products.notifications.importErrorDesc"),
        });
      }
    },
    mapData: (item: any) => {
      // Helper to safely parse numbers
      const parseNumber = (val: any) => {
        if (!val) return 0;
        const num = Number(val);
        return isNaN(num) ? 0 : num;
      };

      const currency = item[t("products.fields.currency")] || "MMK";

      // Use individual price as base price
      const basePrice = parseNumber(item[t("products.fields.basePrice")] || item["Base Price"] || item[t("products.fields.individual")]);

      // Try to find category ID by name if provided name doesn't look like a UUID
      const categoryRaw = item[t("products.fields.category")] || item["Category"] || "";
      let categoryId = item["categoryId"] || "";

      if (!categoryId && categoryRaw) {
         const found = categoryOptions.find(opt => opt.label === categoryRaw);
         if (found) {
            categoryId = found.value;
         }
      }

      return {
        name: item[t("products.fields.name")] || "",
        unit: item[t("products.fields.unit")] || "",
        sku: item[t("products.fields.sku")],
        categoryId: categoryId, 
        currentStock: parseNumber(item[t("products.fields.stock")]),
        basePrice,
      };
    },
  });

  return (
    <>
      <label htmlFor="import-product-input">
        <input
          {...inputProps}
          id="import-product-input"
          style={{ display: "none" }}
        />
        <Button
          variant="outlined"
          size="small"
          startIcon={<FileDownload />}
          component="span"
          disabled={isLoading}
        >
          {t("products.actions.import")}
        </Button>
      </label>
    </>
  );
};
