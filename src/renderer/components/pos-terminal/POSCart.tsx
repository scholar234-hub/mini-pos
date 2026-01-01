import React, { useMemo } from "react";
import { useCart } from "react-use-cart";
import { List, ListItem, ListItemText, IconButton, Typography, Box, Paper, TextField, Button, Divider } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import ReceiptPrintButton from "./InvoicePrintingButton";
import { Order } from "../../types/order";

const POSCart = () => {
  // react-use-cart hooks for managing cart state
  const { items, isEmpty, removeItem, cartTotal, updateItemQuantity, emptyCart } = useCart();

  // Create order object for printing
  const currentOrder: Order = useMemo(() => {
    return {
      id: `ORD-${Date.now()}`,
      date: Date.now(),
      items: items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity ?? 1
      })),
      subtotal: cartTotal,
      tax: 0, // Assuming tax is handled separately or included
      total: cartTotal,
      customer: {
        name: "Walk-in Customer",
        address: "Yangon, Myanmar",
        phone: "09-123456789",
        email: "customer@example.com"
      },
      customFields: [],
      notes: "Thank you for shopping with us!"
    };
  }, [items, cartTotal]);

  // Handler for updating item quantity/weight
  // Enforces minimum value of 0.1 to prevent invalid states
  const handleQuantityChange = (itemId: string, value: string) => {
    const quantity = parseFloat(value);
    if (!isNaN(quantity) && quantity >= 0.1) {
      updateItemQuantity(itemId, quantity);
    }
  };

  // Empty State UI
  if (isEmpty) {
    return (
      <Paper className="w-1/3 flex flex-col h-full border-l bg-gray-50">
        <Box className="p-4 bg-white border-b shadow-sm">
           <Typography variant="h6" className="font-bold text-gray-800">Current Order</Typography>
        </Box>
        <Box className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-2">
          <ShoppingCartCheckoutIcon sx={{ fontSize: 60, opacity: 0.2 }} />
          <Typography variant="body1" fontWeight={500}>
            Cart is empty
          </Typography>
          <Typography variant="caption">
            Select items to begin
          </Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper className="w-1/3 flex flex-col h-full border-l bg-white shadow-xl z-10">
      {/* Header Section */}
      <Box className="p-4 bg-primary-main text-white shadow-md flex justify-between items-center">
        <Typography variant="h6" fontWeight="bold">Current Order</Typography>
        <Typography variant="subtitle2" className="opacity-90">{items.length} items</Typography>
      </Box>
      
      {/* Scrollable Cart Items List */}
      <List className="flex-1 overflow-y-auto overflow-x-hidden py-0 bg-gray-50">
        {items.map((item) => (
          <ListItem
            key={item.id}
            divider
            className="flex flex-col items-start gap-3 p-4 bg-white hover:bg-gray-50 transition-colors"
            sx={{ alignItems: 'stretch' }} // Ensure full width usage
          >
            {/* Top Row: Name and Delete Button */}
            <Box className="flex justify-between items-start w-full">
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" className="leading-tight">
                  {item.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {(item.price || 0).toLocaleString()} per {(item as any).unit || 'unit'}
                </Typography>
              </Box>
              <IconButton 
                size="small" 
                color="error" 
                onClick={() => removeItem(item.id)}
                className="bg-red-50 hover:bg-red-100 -mr-2 -mt-1"
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
            
            {/* Bottom Row: Quantity Input and Total Price */}
            <Box className="flex items-center justify-between w-full mt-1 bg-gray-50 p-2 rounded-lg border border-gray-100">
               <Box className="flex items-center gap-2">
                 <TextField
                  label="Qty/Wt"
                  type="number"
                  size="small"
                  variant="outlined"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                  inputProps={{
                    min: 0.1,
                    step: 0.1,
                    style: { padding: '4px 8px', textAlign: 'center', fontWeight: 'bold' } 
                  }}
                  className="w-20 bg-white"
                  sx={{ '& .MuiInputBase-root': { height: 32 } }}
                />
                <Typography variant="body2" color="text.secondary" className="whitespace-nowrap">
                   x {(item.price || 0).toLocaleString()}
                </Typography>
               </Box>
               
               <Typography variant="subtitle1" fontWeight="bold" color="primary.main">
                 {(item.itemTotal || 0).toLocaleString()}
               </Typography>
            </Box>
          </ListItem>
        ))}
      </List>

      {/* Footer Section: Totals and Actions */}
      <Paper elevation={3} className="p-4 border-t bg-white z-20">
        <Box className="flex justify-between items-center mb-4">
          <Typography variant="h6" color="text.secondary">Total Amount:</Typography>
          <Typography variant="h4" color="primary" fontWeight="bold">
            {cartTotal.toLocaleString()}
          </Typography>
        </Box>
        
        <Box className="grid grid-cols-2 gap-3">
            <Button 
                variant="outlined" 
                color="error" 
                fullWidth
                onClick={() => emptyCart()}
            >
                Clear
            </Button>
            <Box className="w-full">
              <ReceiptPrintButton currentOrder={currentOrder} />
            </Box>
        </Box>
      </Paper>
    </Paper>
  );
};

export default POSCart;
