import React from 'react';
import { TextField, MenuItem } from '@mui/material';
import { useSelect, useTranslate } from '@refinedev/core';

interface CategoryFilterProps {
    value: string;
    onChange: (value: string) => void;
    minWidth?: number | string;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ value, onChange, minWidth = 150 }) => {
    const t = useTranslate();
    const { options } = useSelect({
        resource: "material-category",
        optionLabel: "name",
        optionValue: "id",
        pagination: { mode: "server" }
    });

    const allCategoriesLabel = t("products.placeholders.all_categories", "All Categories");

    return (
        <TextField
            select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={allCategoriesLabel}
            size="small"
            variant="outlined"
            SelectProps={{
                displayEmpty: true,
                renderValue: (selected: any) => {
                    if (!selected) return <span className="text-gray-500">{allCategoriesLabel}</span>;
                    const opt = options?.find(o => o.value === selected);
                    return opt ? opt.label : selected;
                }
            }}
            sx={{
                minWidth,
                "& .MuiOutlinedInput-root": { height: "32px" },
            }}
        >
            <MenuItem value="">
                <span className="text-gray-500">{allCategoriesLabel}</span>
            </MenuItem>
            {options?.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                </MenuItem>
            ))}
        </TextField>
    );
};
