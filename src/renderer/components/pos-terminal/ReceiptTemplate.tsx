  import React from 'react';
import { Box, Typography, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Order } from '../../types/order';

export const ReceiptTemplate = React.forwardRef<HTMLDivElement, { order: Order }>(({ order }, ref) => {
  return (
    <Box 
      ref={ref} 
      sx={{ 
        width: '80mm', 
        padding: '10px', 
        backgroundColor: '#fff',
        color: '#000',
        fontFamily: 'Courier New, monospace'
      }}
    >
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.2rem' }}>POS System</Typography>
        <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>Yangon, Myanmar</Typography>
        <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>09-123456789</Typography>
      </Box>

      <Divider sx={{ my: 1, borderStyle: 'dashed' }} />

      {/* Transaction Info */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Order: {order.id}</Typography>
        <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Date: {new Date(order.date).toLocaleString()}</Typography>
        <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Customer: {order.customer.name}</Typography>
      </Box>

      <Divider sx={{ my: 1, borderStyle: 'dashed' }} />

      {/* Items */}
      <TableContainer>
        <Table size="small" sx={{ '& .MuiTableCell-root': { padding: '4px 0', border: 'none', fontSize: '0.9rem', fontFamily: 'inherit' } }}>
          <TableHead>
            <TableRow>
              <TableCell>Item</TableCell>
              <TableCell align="right">Qty</TableCell>
              <TableCell align="right">Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {order.items.map((item, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Typography variant="body2" sx={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.name}</Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.8rem' }}>@{item.price.toLocaleString()}</Typography>
                </TableCell>
                <TableCell align="right">{item.quantity}</TableCell>
                <TableCell align="right">{(item.price * item.quantity).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Divider sx={{ my: 1, borderStyle: 'dashed' }} />

      {/* Totals */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>Subtotal:</Typography>
        <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>{order.subtotal.toLocaleString()}</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Total:</Typography>
        <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{order.total.toLocaleString()}</Typography>
      </Box>

      <Divider sx={{ my: 1, borderStyle: 'dashed' }} />

      {/* Custom Fields & Notes */}
      {(order.customFields?.length > 0 || order.notes) && (
        <Box sx={{ mb: 2 }}>
          {order.customFields?.map((field, i) => (
            <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{field.key}:</Typography>
              <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{field.value}</Typography>
            </Box>
          ))}
          {order.notes && (
            <Typography variant="body2" sx={{ fontSize: '0.8rem', fontStyle: 'italic', mt: 1 }}>
              Note: {order.notes}
            </Typography>
          )}
          <Divider sx={{ my: 1, borderStyle: 'dashed' }} />
        </Box>
      )}

      {/* Footer */}
      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>Thank you for your purchase!</Typography>
        <Typography variant="caption" sx={{ fontSize: '0.8rem' }}>Please come again.</Typography>
      </Box>
    </Box>
  );
});

ReceiptTemplate.displayName = 'ReceiptTemplate';
