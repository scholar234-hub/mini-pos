import React, { useState } from 'react';
import { Box, InputBase, IconButton } from '@mui/material';
import { Search as SearchIcon, Close as ClearIcon } from '@mui/icons-material';

interface SearchBarProps {
    placeholder?: string;
    onSearch: (value: string) => void;
    width?: string | number;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
    placeholder = "Search...", 
    onSearch, 
    width = 288 // Default to w-72 (18rem = 288px)
}) => {
    const [value, setValue] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        onSearch(newValue);
    };

    const handleClear = () => {
        setValue("");
        onSearch("");
    };

    return (
        <Box 
            sx={{ width }}
            className="px-2 h-8 border border-gray-200 bg-gray-100 rounded-sm flex items-center gap-2"
        >
            <SearchIcon className="text-gray-600 text-[16px]" />
            <InputBase
                placeholder={placeholder}
                value={value}
                className="w-full text-[13px]"
                onChange={handleChange}
                inputProps={{ "aria-label": "search" }}
            />
            {value && (
                <IconButton
                    size="small"
                    onClick={handleClear}
                    className="text-gray-500 hover:text-gray-700"
                >
                    <ClearIcon fontSize="small" />
                </IconButton>
            )}
        </Box>
    );
};
