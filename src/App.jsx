import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Common Components
import Navbar from "./components/common/Navbar.jsx";
import Footer from "./components/common/Footer.jsx";
import CartDrawer from "./components/customer/CartDrawer.jsx";

// Customer pages
import HomePage from "./pages/customer/HomePage.jsx";
import MenuPage from "./pages/customer/MenuPage.jsx";
import CustomCakePage from "./pages/customer/CustomCakePage.jsx";
import CheckoutPage from "./pages/customer/CheckoutPage.jsx";
import OrderConfirmationPage from "./pages/customer/OrderConfirmationPage.jsx";
import OrderTrackingPage from "./pages/customer/OrderTrackingPage.jsx";
import OrderHistoryPage from "./pages/customer/OrderHistoryPage.jsx";
import FavoritesPage from "./pages/customer/FavoritesPage.jsx";
import OffersPage from "./pages/customer/OffersPage.jsx";
import SubscriptionPage from "./pages/customer/SubscriptionPage.jsx";
import ProfilePage from "./pages/customer/ProfilePage.jsx";
import LoginPage from "./pages/customer/LoginPage.jsx";

// Staff pages
import StaffDashboardPage from "./pages/staff/StaffDashboardPage.jsx";
import CakeQueuePage from "./pages/staff/CakeQueuePage.jsx";
import BakingSchedulePage from "./pages/staff/BakingSchedulePage.jsx";

// Admin pages
import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";
import ProductManagementPage from "./pages/admin/ProductManagementPage.jsx";
import CustomCakeAdminPage from "./pages/admin/CustomCakeAdminPage.jsx";
import RecipeInventoryPage from "./pages/admin/RecipeInventoryPage.jsx";
import CapacityManagementPage from "./pages/admin/CapacityManagementPage.jsx";
import OrderManagementPage from "./pages/admin/OrderManagementPage.jsx";
import SupplierPoPage from "./pages/admin/SupplierPoPage.jsx";
import CouponsAdminPage from "./pages/admin/CouponsAdminPage.jsx";
import ReviewsAdminPage from "./pages/admin/ReviewsAdminPage.jsx";

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#FAF6F0' }}>
        {/* Master Navigation Bar on all pages */}
        <Navbar onOpenCart={() => setCartOpen(true)} />

        {/* Slide-in Cart Drawer */}
        <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

        {/* Page Content */}
        <main style={{ flex: 1 }}>
          <Routes>
            {/* Customer routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/custom-cake" element={<CustomCakePage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
            <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
            <Route path="/order-tracking" element={<OrderTrackingPage />} />
            <Route path="/track/:id" element={<OrderTrackingPage />} />
            <Route path="/order-history" element={<OrderHistoryPage />} />
            <Route path="/orders" element={<OrderHistoryPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/subscription" element={<SubscriptionPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<LoginPage />} />

            {/* Staff routes */}
            <Route path="/staff" element={<StaffDashboardPage />} />
            <Route path="/staff/dashboard" element={<StaffDashboardPage />} />
            <Route path="/staff/queue" element={<CakeQueuePage />} />
            <Route path="/staff/schedule" element={<BakingSchedulePage />} />
            <Route path="/staff/baking" element={<BakingSchedulePage />} />

            {/* Admin routes */}
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/products" element={<ProductManagementPage />} />
            <Route path="/admin/custom-cake" element={<CustomCakeAdminPage />} />
            <Route path="/admin/custom-options" element={<CustomCakeAdminPage />} />
            <Route path="/admin/recipes" element={<RecipeInventoryPage />} />
            <Route path="/admin/inventory" element={<RecipeInventoryPage />} />
            <Route path="/admin/capacity" element={<CapacityManagementPage />} />
            <Route path="/admin/orders" element={<OrderManagementPage />} />
            <Route path="/admin/suppliers" element={<SupplierPoPage />} />
            <Route path="/admin/coupons" element={<CouponsAdminPage />} />
            <Route path="/admin/reviews" element={<ReviewsAdminPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
