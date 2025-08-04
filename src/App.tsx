import { BrowserRouter, Route, Routes, Link, Navigate } from "react-router-dom";
import ProductsPage from "./pages/Products";
import PagesPage from "./pages/Pages";
import PricePlansPage from "./pages/PricePlans";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-200 space-x-4">
        <Link to="/products">Products</Link>
        <Link to="/pages">Pages</Link>
        <Link to="/price-plans">Price Plans</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/pages" element={<PagesPage />} />
        <Route path="/price-plans" element={<PricePlansPage />} />
      </Routes>
    </BrowserRouter>
  );
}