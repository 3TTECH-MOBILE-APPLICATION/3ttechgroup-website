import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import GatewayPage from "./pages/GatewayPage";
import HomePage from "./pages/HomePage";
import SmartHomePage from "./pages/SmartHomePage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/solutions/smart-home" element={<SmartHomePage />} />
        <Route path="/products/gateway" element={<GatewayPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
