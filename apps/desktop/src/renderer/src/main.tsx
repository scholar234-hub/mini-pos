import './assets/main.css'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ThemeProvider, StyledEngineProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { RefineThemes } from '@refinedev/mui'
import { GlobalStyles } from '@mui/material'
import { StrictMode } from 'react'
import '@pos/i18n'
import { theme } from './assets/theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyledEngineProvider enableCssLayer>
       <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>
)
