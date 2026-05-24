import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import RenterDashboard from "./pages/renter-dashboard/RenterDashboard";
import VendorDashboard from "./pages/vendor-dashboard/VendorDashboard";
import VendorProducts from "./pages/vendor-dashboard/VendorProducts";
import AdminDashboard from "./pages/admin-dashboard/AdminDashboard";
import AllProducts from "./pages/renter-dashboard/AllProducts";
import RentalManagement from "./pages/vendor-dashboard/RentalManagement";
import ProductDetails from "./pages/renter-dashboard/ProductDetails";
import MyBookings from "./pages/renter-dashboard/MyBookings";
import Cart from "./pages/renter-dashboard/Cart";
import MyProducts from "./pages/vendor-dashboard/MyProducts";
import Checkout from "./pages/renter-dashboard/Checkout";
import MaintenanceRequests from "./pages/vendor-dashboard/MaintenanceRequests";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
  path="/reset-password/:token"
  element={<ResetPassword />}
/>
        <Route
          path="/renter-dashboard"
          element={<RenterDashboard />}
        />
        <Route
          path="/vendor-dashboard"
          element={<VendorDashboard />}
        />
        <Route
          path="/vendor-products"
          element={<VendorProducts />}
        />
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
      <Route
  path="/products"
  element={<AllProducts />}
/>

<Route
  path="/product/:id"
  element={<ProductDetails />}
/>

<Route
  path="/cart"
  element={<Cart />}
/>

<Route
  path="/rental-management"
  element={<RentalManagement />}
/>
<Route
  path="/my-bookings"
  element={<MyBookings />}
/>
<Route
  path="/my-products"
  element={<MyProducts />}
/>
<Route
  path="/checkout"
  element={<Checkout />}
/>
<Route
  path="/maintenance-requests"
  element={<MaintenanceRequests />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;