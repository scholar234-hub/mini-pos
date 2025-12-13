// Header.tsx - Matching Your Design Exactly
import { CheckCircle } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  return (
    <Box
      className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0"
    >
      {/* Left: Title */}
      <div className="flex flex-col">
        <Typography variant="h6" className="text-lg font-semibold text-gray-900 m-0">
          Dashboard
        </Typography>
        <span className="text-sm text-gray-500">Store Overview</span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Status Pill - Cash Drawer Open */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200">
          <CheckCircle className="text-sm" />
          Cash Drawer Open
        </div>

        {/* Language Switcher */}
        <LanguageSwitcher/>
      </div>
    </Box>
  );
};

export default Header;
