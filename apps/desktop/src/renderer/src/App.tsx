import { I18nProvider, Refine } from '@refinedev/core'
import dataProvider from '@refinedev/simple-rest'
import routerProvider, { NavigateToResource } from '@refinedev/react-router'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router'
import { ThemedLayout, RefineSnackbarProvider } from '@refinedev/mui'
import Sample from '../pages/Sample'
import SideBar from '@components/SideBar'
import Header from '@components/Header'
const API_URL = 'https://api.fake-rest.refine.dev'
import { useTranslation as useI18Next } from 'react-i18next'

export default function App() {
  const { t, i18n } = useI18Next()

  const i18nProvider: I18nProvider = {
    translate: (key: string, options?: Record<string, unknown>) =>
      ((i18n.t as any)(key, options) as string) ?? key,
    changeLocale: (lang: string) => i18n.changeLanguage(lang),
    getLocale: () => i18n.language
  }
  return (
    <BrowserRouter>
      <RefineSnackbarProvider>
        <Refine
          dataProvider={dataProvider(API_URL)}
          routerProvider={routerProvider}
          i18nProvider={i18nProvider}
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
                <ThemedLayout Header={Header} Sider={SideBar}>
                  <Outlet />
                </ThemedLayout>
              }
            >
              <Route index element={<NavigateToResource resource="samples" />} />
              <Route path="/samples" element={<Sample />} />
            </Route>
          </Routes>
        </Refine>
      </RefineSnackbarProvider>
    </BrowserRouter>
  )
}
