import * as React from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  TextField,
  Box,
  Typography,
  InputAdornment
} from '@mui/material';
import { useTranslate, useList, useNotification } from '@refinedev/core';
import { CustomerTypeRow } from '@renderer/types/trpc';
import { client } from '@renderer/render';
import { Settings } from '@mui/icons-material';

export default function GlobalMarkupDialog(): React.ReactElement {
  const t = useTranslate();
  const { open } = useNotification();
  const [isOpen, setIsOpen] = React.useState(false);
  const [markups, setMarkups] = React.useState<Record<string, string>>({});

  const { result : customerTypes,  query : {isLoading} } = useList<CustomerTypeRow>({
    resource: 'customerType',
    pagination: { mode: 'off' },
  });

  // Initialize markups from fetched data
  React.useEffect(() => {
    if (customerTypes?.data) {
      const initialMarkups: Record<string, string> = {};
      customerTypes.data.forEach(type => {
        initialMarkups[type.id] = String(type.defaultMarkup || 0);
      });
      setMarkups(initialMarkups);
    }
  }, [customerTypes?.data, isOpen]);

  const handleMarkupChange = (id: string, value: string) => {
    setMarkups(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSave = async () => {
    try {
      const promises = Object.entries(markups).map(([id, markup]) => 
        client.customerType.updateGlobalMarkup.mutate({
          id,
          markupPercentage: Number(markup) || 0
        })
      );

      await Promise.all(promises);

      open?.({
        type: 'success',
        message: t('products.dialogs.markup.success', 'Markups updated successfully'),
        description: t('products.dialogs.markup.success_desc', 'All product prices have been updated')
      });
      
      setIsOpen(false);
      // Reload window to reflect changes in the table immediately (simpler than invalidating queries for now)
      window.location.reload();
    } catch (error) {
      open?.({
        type: 'error',
        message: t('products.dialogs.markup.error', 'Failed to update markups'),
        description: t('products.dialogs.markup.error_desc', 'An error occurred while updating prices')
      });
    }
  };

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        startIcon={<Settings />}
        onClick={() => setIsOpen(true)}
      >
        {t('products.actions.markup', 'Pricing Settings')}
      </Button>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          {t('products.dialogs.markup.title', 'Global Pricing Settings')}
        </DialogTitle>

        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            {t('products.dialogs.markup.subtitle', 'Set default markup percentage for each customer type. This will update ALL existing products.')}
          </DialogContentText>

          <Box className="space-y-4">
            {isLoading ? (
              <Typography>Loading...</Typography>
            ) : (
              customerTypes?.data
                .filter(type => type.name !== 'INDIVIDUAL') // Skip individual as it's base price
                .map(type => (
                  <TextField
                    key={type.id}
                    label={type.name}
                    type="number"
                    size="small"
                    fullWidth
                    variant="outlined"
                    value={markups[type.id] ?? 0}
                    onChange={(e) => handleMarkupChange(type.id, e.target.value)}
                    InputProps={{
                      endAdornment: <InputAdornment position="end">%</InputAdornment>,
                    }}
                  />
                ))
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setIsOpen(false)}>
            {t('common.cancel', 'Cancel')}
          </Button>
          <Button onClick={handleSave} variant="contained" autoFocus>
            {t('common.save', 'Save & Update All')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
