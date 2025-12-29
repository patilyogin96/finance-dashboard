import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Stocks from "./pages/Stocks";
import Crypto from "./pages/Crypto";
import Expenses from "./pages/Expenses";
import Settings from "./pages/Settings";
import { FeatureFlagContextProvider } from "./FeatureFlagContext";
import FeatureRouteProtector from "./FeatureRouteProtector";

export default function App() {
  return (

    <FeatureFlagContextProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route
              path="/"
              element={
                <FeatureRouteProtector
                  flag="DASHBOARD_ENABLED"
                  element={<Dashboard />}
                />
              }
            />

            <Route
              path="/stocks"
              element={
                <FeatureRouteProtector
                  flag="STOCKS_ENABLED"
                  element={<Stocks />}
                />
              }
            />

            <Route
              path="/crypto"
              element={
                <FeatureRouteProtector
                  flag="CRYPTO_ENABLED"
                  element={<Crypto />}
                />
              }
            />

            <Route
              path="/expenses"
               element={
                <FeatureRouteProtector
                  flag="EXPENSES_ENABLED"
                  element={<Expenses />}
                />
              }
            />

            <Route
              path="/settings"
              element={
                <FeatureRouteProtector
                  flag="SETTINGS_ENABLED"
                  element={<Settings />}
                />
              }
            />
          </Routes>
        </Layout>
      </BrowserRouter>

    </FeatureFlagContextProvider>

  );
}
