import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab } from '@mui/material';
import { useTranslate } from '@refinedev/core';
import { CategoryList } from '@components/settings/CategoryList';
import { CustomerTypeList } from '@components/settings/CustomerTypeList';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

export default function SettingsPage(): React.ReactElement {
  const t = useTranslate();
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box className="p-4">
      <Typography variant="h5" sx={{ mb: 3 }}>{t('settings.title', 'Settings')}</Typography>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="settings tabs">
          <Tab label={t('settings.categories.title', 'Categories')} />
          <Tab label={t('settings.customerTypes.title', 'Customer Types')} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <CategoryList />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <CustomerTypeList />
      </CustomTabPanel>
    </Box>
  );
}
