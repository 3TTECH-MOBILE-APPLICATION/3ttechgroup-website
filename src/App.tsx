import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import PageHero from "./components/PageHero";
import { BasketProvider } from "./context/BasketContext";
import BasketPage from "./pages/BasketPage";
import CheckoutPage from "./pages/CheckoutPage";
import CompatibilityPage from "./pages/CompatibilityPage";
import ConfiguratorPage from "./pages/ConfiguratorPage";
import ContactPage from "./pages/ContactPage";
import GatewayPage from "./pages/GatewayPage";
import GenericPage from "./pages/GenericPage";
import HomePage from "./pages/HomePage";
import MarketplacePage from "./pages/MarketplacePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import SmartHomePage from "./pages/SmartHomePage";
import SolutionPage from "./pages/SolutionPage";
import SolutionsOverviewPage from "./pages/SolutionsOverviewPage";

export default function App() {
  return (
    <BasketProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsOverviewPage />} />
          <Route path="/solutions/smart-home" element={<SmartHomePage />} />
          <Route path="/solutions/:slug" element={<SolutionPage />} />
          <Route path="/products/gateway" element={<GatewayPage />} />
          <Route
            path="/products/software"
            element={<GenericPage routeKey="software" />}
          />
          <Route
            path="/technology"
            element={<GenericPage routeKey="technology" />}
          />
          <Route path="/compatibility" element={<CompatibilityPage />} />
          <Route path="/shop" element={<MarketplacePage />} />
          <Route path="/shop/:category" element={<MarketplacePage />} />
          <Route
            path="/shop/product/:slug"
            element={<ProductDetailPage />}
          />
          <Route path="/configure" element={<ConfiguratorPage />} />
          <Route path="/basket" element={<BasketPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/partners/:page"
            element={<GenericPage />}
          />
          <Route
            path="/resources"
            element={<GenericPage routeKey="resources" />}
          />
          <Route
            path="/support"
            element={<GenericPage routeKey="support" />}
          />
          <Route
            path="/developers"
            element={<GenericPage routeKey="developers" />}
          />
          <Route
            path="/downloads"
            element={<GenericPage routeKey="downloads" />}
          />
          <Route
            path="/about"
            element={<GenericPage routeKey="about" />}
          />
          <Route
            path="/companies"
            element={<GenericPage routeKey="companies" />}
          />
          <Route
            path="/services"
            element={<GenericPage routeKey="services" />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/account/:page" element={<GenericPage />} />
          <Route
            path="*"
            element={
              <PageHero
                title="Page not found"
                description="This route is not included in the current website."
              />
            }
          />
        </Route>
      </Routes>
    </BasketProvider>
  );
}
