import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import OrderHistory from './pages/OrderHistory';
import TrackOrder from './pages/TrackOrder';
import ClosingOffersPage from './pages/ClosingOffersPage';
import BudgetFoodsPage from './pages/BudgetFoodsPage';
import MidnightCravingsPage from './pages/MidnightCravingsPage';
import AIChefWidget from './components/AIChefWidget';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';

/** Redirect unauthenticated users to /login, preserving the intended destination. */
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return children;
};

function AppRoutes() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/offers" element={<ClosingOffersPage />} />
          <Route path="/budget" element={<BudgetFoodsPage />} />
          <Route path="/midnight" element={<MidnightCravingsPage />} />
          <Route path="/category/:categoryName" element={<Category />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <OrderHistory />
              </PrivateRoute>
            }
          />
          <Route
            path="/track/:orderId"
            element={
              <PrivateRoute>
                <TrackOrder />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
      <AIChefWidget />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;
