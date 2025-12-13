// LanguageSwitcher.tsx - Modern Button Toggle (Your Logic Preserved)
import React from 'react';
import { Button, Box } from '@mui/material';
import { useTranslation } from '@refinedev/core';
import { useState } from 'react';

// Optional: Import flags if you want visual icons (or use emojis below)
import enFlag from '../../../resources/en-flag.svg';
import mmFlag from '../../../resources/mm-flag.svg';

const LanguageSwitcher = () => {
  const { changeLocale, getLocale } = useTranslation();
  const [locale, setLocale] = useState(getLocale());

  const handleChange = async (value: string) => {
    await changeLocale(value);
    setLocale(value);
  };

  const isEnglish = locale === 'en';

  return (
    <Button
      onClick={() => handleChange(isEnglish ? 'mm' : 'en')}
      sx={{
        minWidth: 'auto',
        padding: '6px 10px',
        borderRadius: '3px',                    // modern pill shape
        textTransform: 'none',
        fontWeight: 600,
        color: '#1e293b',                        // slate-800
        backgroundColor: '#f1f5f9',              // subtle slate-100 b
        transition: 'all 0.2s ease',
        '&:active': {
          transform: 'translateY(1px)',
        },
      }}
    >
        <img src={isEnglish ? enFlag : mmFlag} alt="" className="w-5 h-5 rounded-sm" />

    </Button>
  );
};

export default LanguageSwitcher;