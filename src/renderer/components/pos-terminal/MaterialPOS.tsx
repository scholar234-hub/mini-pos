// POS Terminal: displays materials as square cards with infinite scrolling
import React, { useState } from "react";
import { useInfiniteList, HttpError } from "@refinedev/core";
import { Box, Typography, CircularProgress, LinearProgress, Card, CardContent, CardActionArea } from "@mui/material";
import { MaterialRow } from "@renderer/types/trpc";
import { useCart } from "react-use-cart";

export const POSMaterialSelection: React.FC = () => {
  // Fetch paginated materials using Refine's useInfiniteList
  const {
    result: { data, hasNextPage },
    query: { isError, isLoading, fetchNextPage, isFetchingNextPage },
  } = useInfiniteList<MaterialRow, HttpError>({
    resource: "materials",
    pagination: {
      pageSize: 15, // items per page
    },
  });

  const { addItem } = useCart();
  
  const handleItemClick = (item: MaterialRow) => {
    addItem(
      { 
        ...item, 
        price: (item as any).basePrice || 0,
        unit: (item as any).unit // Store unit in cart item
      }, 
      1 // Default quantity is 1
    );
  };

  // Initial loading indicator
  if (isLoading)
    return (
      <Box className="h-screen flex items-center justify-center">
        <CircularProgress />
      </Box>
    );
  if (isError) return <Typography color="error">Something went wrong</Typography>;

  // Flatten infinite query pages into a single array
  const allItems = (data?.pages ?? []).flatMap((page) => page.data);

  return (
    <div
      className="flex-1 h-full overflow-y-auto custom-scrollbar"
      style={{ minHeight: 0 }}
      // Trigger next page when near the bottom
      onScroll={(e) => {
        const el = e.currentTarget;
        const nearBottom =
          el.scrollHeight - el.scrollTop - el.clientHeight < 60;

        if (nearBottom && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
    >
      {/* Responsive card grid */}
      <Box className="p-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
        {allItems.map((item) => (
          <Card key={item.id} className="aspect-square flex">
            <CardActionArea 
              className="h-full" 
              onClick={() => handleItemClick(item)}
            >
              {/* Card content: name and secondary line */}
              <CardContent className="h-full flex items-center justify-center flex-col gap-1 p-2">
                <Typography variant="subtitle2" className="truncate">
                  {item.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" className="truncate">
                  {(item as any).material ?? (item as any).unit ?? ""}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>

      {/* Loading bar while fetching next page */}
      {isFetchingNextPage && <LinearProgress />}
    </div>
  );
};
