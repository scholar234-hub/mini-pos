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
  InputAdornment,
  CircularProgress
} from '@mui/material';
import { useTranslate, useList, useInvalidate } from '@refinedev/core';
import { Settings } from '@mui/icons-material';
import { client } from '@renderer/render';

export default function GlobalMarkupDialog(): React.ReactElement {
  const t = useTranslate();
  const invalidate = useInvalidate();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Fetch customer types - simple and clean
  const { result : customerTypes,  query : {isLoading} } = useList({
    resource: 'customerType',
    pagination: { mode: 'off' },
  });

  // Simple form submission - no complex state management
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      // Get form data directly from the form
      const formData = new FormData(event.currentTarget);
      
      // Create update promises for each customer type
      const updates = customerTypes?.data
        ?.filter(type => type.name !== 'INDIVIDUAL')
        .map(type => {
          const markup = Number(formData.get(`markup_${type.id}`)) || 0;
          return client.customerType.updateGlobalMarkup.mutate({
            id: String(type.id),
            markupPercentage: markup
          });
        }) || [];

      // Wait for all updates to complete
      await Promise.all(updates);

      // Invalidate cache to refresh data (no page reload needed!)
      // 'resourceAll' ensures that both list and detail (edit form) data are refreshed
      invalidate({
        resource: 'materials',
        invalidates: ['resourceAll']
      });
      
      // Also invalidate customer types to ensure EditProduct dialogs get the new default markups
      invalidate({
        resource: 'customerType',
        invalidates: ['resourceAll']
      });

      setIsOpen(false);
      
    } catch (error) {
      console.error('Failed to update markups:', error);
      alert(t('products.dialogs.markup.error', 'Failed to update markups'));
    } finally {
      setIsSubmitting(false);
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
        onClose={() => !isSubmitting && setIsOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <form onSubmit={handleSubmit}>
          <DialogTitle>
            {t('products.dialogs.markup.title', 'Global Pricing Settings')}
          </DialogTitle>

          <DialogContent>
            <DialogContentText sx={{ mb: 2 }}>
              {t('products.dialogs.markup.subtitle', 'Set markup percentage for each customer type. This will update ALL products.')}
            </DialogContentText>

            {isLoading ? (
              <Box display="flex" justifyContent="center" p={2}>
                <CircularProgress />
              </Box>
            ) : (
              <Box className="space-y-4">
                {customerTypes?.data
                  ?.filter(type => type.name !== 'INDIVIDUAL')
                  ?.map(type => (
                    <TextField
                      key={type.id}
                      name={`markup_${type.id}`}
                      label={type.name}
                      type="number"
                      size="small"
                      fullWidth
                      variant="outlined"
                      defaultValue={type.defaultMarkup || 0}
                      inputProps={{ step: "0.01", min: "0" }}
                      InputProps={{
                        endAdornment: <InputAdornment position="end">%</InputAdornment>,
                      }}
                      disabled={isSubmitting}
                    />
                  ))}
              </Box>
            )}
          </DialogContent>

          <DialogActions>
            <Button 
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
            >
              {t('common.cancel', 'Cancel')}
            </Button>
            <Button 
              type="submit"
              variant="contained"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Updating...
                </>
              ) : (
                t('common.save', 'Save & Update All')
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}