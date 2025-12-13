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

const drawerWidth = 192; // w-48

const navItems = [
  { text: 'Dashboard', icon: DashboardIcon, active: true },
  { text: 'Products', icon: InventoryIcon },
  { text: 'Orders', icon: ChecklistIcon },
  { text: 'Shipments', icon: LocalShippingIcon },
  { text: 'Reports', icon: BarChartIcon },
  { text: 'Settings', icon: SettingsIcon },
];

const Sidebar = () => {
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
        {/* Compact Logo - 48px height */}
        <Box className="h-12 flex items-center px-3 border-b border-gray-200">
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
                  mx-2 mb-0.5 py-1.5 rounded-md gap-3
                  ${isActive 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                {/* Left accent bar */}
                <Box className={`w-1 h-5 rounded-full ${isActive ? 'bg-white opacity-80' : 'bg-transparent'}`} />

                <ListItemIcon className="min-w-0">
                  <Icon className={`text-lg ${isActive ? 'text-white' : 'text-gray-700'}`} />
                </ListItemIcon>

                <ListItemText
                  primary={item.text}
                />
              </ListItemButton>
            );
          })}
        </List>

        {/* Logout at bottom */}
        <Box className="border-t border-gray-200 p-1">
          <ListItemButton className="mx-2 py-1.5 rounded-md gap-3 text-red-600 hover:bg-red-50">
            <Box className="w-1 h-5 rounded-full" />
            <ListItemIcon className="min-w-0 text-red-600">
              <LogoutIcon className="text-lg" />
            </ListItemIcon>
            <ListItemText
              primary="Logout"
            />
          </ListItemButton>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;