// Sidebar.tsx - Ultra-Compact POS (MUI + Tailwind)
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Inventory as InventoryIcon,
  Checklist as ChecklistIcon,
  LocalShipping as LocalShippingIcon,
  BarChart as BarChartIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Store as StoreIcon,
} from '@mui/icons-material';
import { useTranslation } from '@refinedev/core';

const drawerWidth = 192;
const Sidebar = () => {
  const { translate: t } = useTranslation();
  const navItems = [
    { text: t('sidebar.dashboard'), icon: DashboardIcon, active: true },
    { text: t('sidebar.products'), icon: InventoryIcon },
    { text: t('sidebar.purchase_orders'), icon: ChecklistIcon },
    { text: t('sidebar.shipments'), icon: LocalShippingIcon },
    { text: t('sidebar.reports'), icon: BarChartIcon },
    { text: t('sidebar.settings'), icon: SettingsIcon },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          borderRight: '1px solid #e5e7eb',
          bgcolor: '#fff',
        },
      }}
    >
      <Box className="flex flex-col h-full">
        {/* Compact Logo - 56px height */}
        <Box className="h-14 flex items-center px-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <StoreIcon className="text-base text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-900">POS Refine</span>
          </div>
        </Box>

        {/* Navigation - Ultra tight items */}
        <List className="flex-1 py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.active;

            return (
              <ListItemButton
                key={item.text}
                selected={isActive}
                className={`
                  mx-2 mb-0.5 py-1 rounded-md gap-2 px-2 justify-start
                  ${isActive 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                {/* Left accent bar */}
                <Box className={`w-1 h-4 rounded-full ${isActive ? 'bg-white opacity-80' : 'bg-transparent'}`} />

                <ListItemIcon className="min-w-0 mr-2">
                  <Icon className={`text-base ${isActive ? 'text-white' : 'text-gray-700'}`} />
                </ListItemIcon>

                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{ sx: { fontSize: 12, lineHeight: 1.2, fontWeight: 500 } }}
                />
              </ListItemButton>
            );
          })}
        </List>

        {/* Logout at bottom */}
        <Box className="border-t border-gray-200 p-1">
          <ListItemButton className="mx-2 py-1 rounded-md gap-2 px-2 justify-start text-red-600 hover:bg-red-50">
            <Box className="w-1 h-4 rounded-full" />
            <ListItemIcon className="min-w-0 mr-2 text-red-600">
              <LogoutIcon className="text-base" />
            </ListItemIcon>
            <ListItemText
              primary={t('sidebar.logout')}
              primaryTypographyProps={{ sx: { fontSize: 12, lineHeight: 1.2, fontWeight: 500 } }}
            />
          </ListItemButton>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
