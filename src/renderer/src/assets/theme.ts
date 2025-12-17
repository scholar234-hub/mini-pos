// theme.ts
import { RefineThemes } from '@refinedev/mui'
import { createTheme, type TypographyVariantsOptions } from '@mui/material/styles'
import type {} from '@mui/x-data-grid/themeAugmentation';

const typography: TypographyVariantsOptions = {
  fontFamily: [
    'MyayPhyuFont',
    'system-ui',
    '-apple-system',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    '"Noto Sans"',
    '"Liberation Sans"',
    'sans-serif'
  ].join(',')
}

export const theme = createTheme({
  ...RefineThemes.Blue,
  typography: {
    ...typography
  },
  components: {
    ...RefineThemes.Blue.components,
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
          '&.Mui-focused': {
            color: '#2563eb'
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '3px',
          backgroundColor: '#f8fafc',
          '& fieldset': {
            borderColor: '#e2e8f0'
          },
          '&:hover fieldset': {
            borderColor: '#94a3b8'
          },
          '&.Mui-focused fieldset': {
            borderColor: '#2563eb'
          }
        },
        input: {
          paddingTop: '7px',
          paddingBottom: '7px',
          fontSize: '0.8125rem'
        }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '3px',
          fontSize: '0.8125rem',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none'
          }
        },
        contained: {
          backgroundColor: '#2563eb',
          '&:hover': {
            backgroundColor: '#1d4ed8'
          }
        },
        text: {
          color: '#64748b',
          fontWeight: 500,
          '&:hover': {
            backgroundColor: '#e2e8f0'
          }
        }
      }
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontSize: '1.125rem',
          fontWeight: 600,
          padding: '24px 24px 8px 24px'
        }
      }
    },
    MuiDialogContentText: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
          color: '#64748b',
          marginBottom: '24px'
        }
      }
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '0 24px 16px 24px'
        }
      }
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '16px 24px',
          gap: '12px',
          backgroundColor: '#f8fafc'
        }
      }
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          fontSize: 13,
          "& .MuiDataGrid-columnHeaders": { fontSize: 13, backgroundColor: "#f8fafc" },
          "& .MuiDataGrid-columnHeader": {
            display: "flex",
            alignItems: "center",
          },
          "& .MuiDataGrid-cell": {
            display: "flex",
            alignItems: "center",
            fontSize: 13,
            py: 0.5,
            borderRight: "1px solid #e5e7eb",
          },
          "& .MuiDataGrid-columnSeparator": {
            visibility: "visible",
            color: "#e5e7eb",
          },
          "& .MuiDataGrid-cell:focus": { outline: "none" },
          "& .MuiDataGrid-cell:focus-within": { outline: "none" },
          "& .MuiDataGrid-columnHeader:focus": { outline: "none" },
          "& .MuiDataGrid-columnHeader:focus-within": { outline: "none" },
          "& .MuiDataGrid-columnHeaderTitle": { fontSize: 13, fontWeight: "bold" },
        }
      }
    }
  }
})
