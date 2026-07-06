import { Route, Routes } from "react-router-dom";
import AboutPage from "./pages/About";
import HomePage from "./pages/Home";
import LogisticsPage from "./pages/Logistics";
import ProductsPage from "./pages/Products";
import SourcingPage from "./pages/Sourcing";
import ContactPage from "./pages/Contact";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/sourcing" element={<SourcingPage />} />
      <Route path="/logistics" element={<LogisticsPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}
