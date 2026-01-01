// Refine core and i18n provider types
import { I18nProvider, Refine } from '@refinedev/core'
// Simple REST data provider for demo API
// React Router integration for Refine
import routerProvider, { NavigateToResource, UnsavedChangesNotifier } from '@refinedev/react-router'
// Standard React Router primitives
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom'
// Refine MUI layout and snackbar provider
import { ThemedLayout, RefineSnackbarProvider, useNotificationProvider } from '@refinedev/mui'
// App pages and layout components
import SideBar from '@components/Layout/SideBar'
import Header from '@components/Layout/Header'
// Use i18next instance for Refine i18n provider wiring
import { useTranslation as useI18Next } from 'react-i18next'
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import type { TOptions } from 'i18next'
import type React from 'react'
import DashboardPage from '../pages/dashboard'
import ProductsPage from '../pages/products'
import ShipmentsPage from '../pages/shipments'
import ReportsPage from '../pages/reports'
import { electronDataProvider } from './lib/dataProvider'
import POSterminalPage from '../pages/pos-terminal'
export default function App(): React.ReactElement {
  // Access i18next instance; Refine expects translate/changeLocale/getLocale
  const { i18n } = useI18Next()
  const i18nProvider: I18nProvider = {
    translate: (key: string, options?: TOptions) => i18n.t(key, options) ?? key,
    changeLocale: (lang: string) => i18n.changeLanguage(lang),
    getLocale: () => i18n.language
  }
  return (
    <HashRouter>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <RefineSnackbarProvider>
          <Refine

            notificationProvider={useNotificationProvider}
            // Data fetching configuration
            dataProvider={electronDataProvider}
            // Router integration
            routerProvider={routerProvider}
            // Global i18n provider (translate/changeLocale/getLocale)
            i18nProvider={i18nProvider}
            options={{ disableTelemetry: true, warnWhenUnsavedChanges: true }}
            // Registered resources for routing and navigation
            resources={[
              {
                name: 'materials',
                list: '/products',
              },
            ]}
          >
            <Routes>
              <Route
                element={
                  // App shell: header + sidebar with content via <Outlet />
                  <ThemedLayout Header={Header} Sider={SideBar}>
                    <Outlet />
                  </ThemedLayout>
                }
              >
                {/* Redirect root to the materials resource */}
                <Route index element={<NavigateToResource resource="materials" />} />
                {/* Resource page */}
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/pos-terminal" element={<POSterminalPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/shipments" element={<ShipmentsPage />} />
                <Route path="/reports" element={<ReportsPage />} />
              </Route>
            </Routes>
            <UnsavedChangesNotifier />
          </Refine>
        </RefineSnackbarProvider>
      </LocalizationProvider>
    </HashRouter>
  )
}
