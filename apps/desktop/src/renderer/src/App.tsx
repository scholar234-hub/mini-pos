import { Refine } from "@refinedev/core";
import dataProvider from "@refinedev/simple-rest";
import routerProvider, { NavigateToResource } from "@refinedev/react-router";
import { BrowserRouter, Routes, Route, Outlet } from "react-router";
import {
  ThemedLayout,
  RefineSnackbarProvider,
} from "@refinedev/mui";
import { i18nProvider } from "../providers/LanguageProvider";
import Sample from "../pages/Sample";
import SideBar from "@components/SideBar";
const API_URL = "https://api.fake-rest.refine.dev";

export default function App() {
  return (
    <BrowserRouter>
      <RefineSnackbarProvider>
        <Refine
          dataProvider={dataProvider(API_URL)}
          routerProvider={routerProvider}
          i18nProvider={i18nProvider}
          resources={[
            {
              name: "samples",
              list: "/samples",
            },
          ]}
        >
          <Routes>
            <Route element={
                <ThemedLayout
                  Sider={SideBar}
                >
                  <Outlet />
                </ThemedLayout>
              }
            >
              <Route index element={<NavigateToResource resource="samples" />} />
              <Route path="/samples" element={<Sample/>} />
            </Route>
          </Routes>
        </Refine>
      </RefineSnackbarProvider>
    </BrowserRouter>
  );
}
