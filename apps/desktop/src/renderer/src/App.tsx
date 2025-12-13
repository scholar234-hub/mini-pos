// Refine core and i18n provider types
import { I18nProvider, Refine } from '@refinedev/core'
// Simple REST data provider for demo API
import dataProvider from '@refinedev/simple-rest'
// React Router integration for Refine
import routerProvider, { NavigateToResource } from '@refinedev/react-router'
// Standard React Router primitives
import { BrowserRouter, Routes, Route, Outlet } from 'react-router'
// Refine MUI layout and snackbar provider
import { ThemedLayout, RefineSnackbarProvider } from '@refinedev/mui'
// App pages and layout components
import SideBar from '@components/Layout/SideBar'
import Header from '@components/Layout/Header'
// Demo API endpoint
const API_URL = 'https://api.fake-rest.refine.dev'
// Use i18next instance for Refine i18n provider wiring
import { useTranslation as useI18Next } from 'react-i18next'
import DashboardPage from '../pages/dashboard'
import ProductsPage from '../pages/products'
import PurchaseOrdersPage from '../pages/purchase-orders'
import ShipmentsPage from '../pages/shipments'
import ReportsPage from '../pages/reports'
import SettingsPage from '../pages/settings'

export default function App() {
  // Access i18next instance; Refine expects translate/changeLocale/getLocale
  const { i18n } = useI18Next()
  const i18nProvider: I18nProvider = {
    // Translate keys using i18next; fall back to key if undefined
    translate: (key: string, options?: Record<string, unknown>) =>
      ((i18n.t as any)(key, options) as string) ?? key,
    // Update language globally; Refine will re-render subscribed components
    changeLocale: (lang: string) => i18n.changeLanguage(lang),
    // Current language code
    getLocale: () => i18n.language
  }
  return (
    <BrowserRouter>
      <RefineSnackbarProvider>
        <Refine
          // Data fetching configuration
          dataProvider={dataProvider(API_URL)}
          // Router integration
          routerProvider={routerProvider}
          // Global i18n provider (translate/changeLocale/getLocale)
          i18nProvider={i18nProvider}
          // Registered resources for routing and navigation
          resources={[
            {
              name: 'samples',
              list: '/samples'
            }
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
              {/* Redirect root to the 'samples' resource */}
              <Route index element={<NavigateToResource resource="dashboard" />} />
              {/* Resource page */}
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />
              <Route path="/shipments" element={<ShipmentsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </Refine>
      </RefineSnackbarProvider>
    </BrowserRouter>
  )
}
