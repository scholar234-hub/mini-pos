import React, { useRef, useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Box, IconButton, Tooltip } from '@mui/material';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PrintIcon from '@mui/icons-material/Print';
import CloseIcon from '@mui/icons-material/Close';
import { Order } from '../../types/order';
import { ReceiptTemplate } from './ReceiptTemplate';

const ReceiptPrintButton = ({ currentOrder }: { currentOrder: Order }) => {
  const componentRef = useRef<HTMLDivElement>(null);
  const [openPreview, setOpenPreview] = useState(false);

  const handlePrint = () => {
    if (!componentRef.current) return;

    const content = componentRef.current;
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.width = '80mm'; // Set explicit width matching receipt
    iframe.style.height = '1000px'; // Set explicit height to ensure content renders
    iframe.style.top = '-10000px'; // Hide off-screen
    iframe.style.left = '-10000px';
    iframe.style.border = 'none';
    iframe.style.backgroundColor = 'white';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;

    // Copy styles from the main document to the iframe
    // This ensures MUI styles and other CSS are applied
    const styles = document.querySelectorAll('style, link[rel="stylesheet"]');
    styles.forEach(style => {
      doc.head.appendChild(style.cloneNode(true));
    });

    // Clone the receipt content
    doc.body.appendChild(content.cloneNode(true));

    // Print with a small delay to ensure styles are applied
    setTimeout(() => {
      if (iframe.contentWindow) {
        iframe.contentWindow.focus();
        
        // Handle cleanup after print dialog closes
        const cleanup = () => {
          if (document.body.contains(iframe)) {
            document.body.removeChild(iframe);
          }
        };
        
        // Listen for afterprint event (supported in Chrome/Electron)
        iframe.contentWindow.addEventListener('afterprint', cleanup);
        
        // Fallback cleanup in case afterprint doesn't fire (e.g. if print fails immediately)
        // We use a long timeout to avoid removing it while user is in preview
        setTimeout(cleanup, 60000); // 1 minute fallback

        iframe.contentWindow.print();
      }
    }, 500);
  };

  const handleOpenPreview = () => {
    setOpenPreview(true);
  };

  const handleClosePreview = () => {
    setOpenPreview(false);
  };

  const hasItems = currentOrder?.items?.length > 0;

  return (
    <div>
      {/* Hidden Receipt Template - rendered off-screen so we can clone it for printing */}
      <div style={{ position: 'fixed', top: -10000, left: -10000, width: '80mm' }}>
         {currentOrder && <ReceiptTemplate ref={componentRef} order={currentOrder} />}
      </div>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Tooltip title="Preview Receipt">
          <span>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={handleOpenPreview}
              disabled={!hasItems}
              sx={{ minWidth: 'auto', px: 2 }}
            >
              <VisibilityIcon />
            </Button>
          </span>
        </Tooltip>

        <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          startIcon={<ShoppingCartCheckoutIcon />}
          className="shadow-lg"
          onClick={handlePrint}
          disabled={!hasItems}
        >
          Checkout & Print
        </Button>
      </Box>

      {/* Preview Dialog */}
      <Dialog 
        open={openPreview} 
        onClose={handleClosePreview}
        maxWidth="sm"
        scroll="paper"
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Receipt Preview
          <IconButton onClick={handleClosePreview} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ backgroundColor: '#f5f5f5', display: 'flex', justifyContent: 'center', p: 4 }}>
          {currentOrder && (
            <Box sx={{ boxShadow: 3, backgroundColor: 'white' }}>
              <ReceiptTemplate order={currentOrder} />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClosePreview} color="inherit">
            Cancel
          </Button>
          <Button 
            onClick={() => {
              handlePrint();
              handleClosePreview();
            }} 
            variant="contained" 
            startIcon={<PrintIcon />}
            color="primary"
          >
            Print Receipt
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ReceiptPrintButton;
