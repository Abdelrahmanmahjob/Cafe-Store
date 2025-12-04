import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Layout from "../components/layout/Layout"
import Home from "../pages/Home"
import Menu from "../pages/Menu"
import Cart from "../pages/Cart"
import Checkout from "../pages/Checkout"
import MyOrders from "../pages/MyOrders"
import AuthPage from "../pages/AuthPage"
import Dashboard from "../pages/Dashboard"
import { Loader2 } from "lucide-react"

// Protected Route Component
const ProtectedRoute = ({ children, isAdminRequired = false }) => {
  const { user, isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFDF5]">
        <Loader2 className="animate-spin text-orange-500" size={40} />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/auth" replace />
  }

  if (isAdminRequired && !isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

// Public Route - للمستخدمين غير المسجلين فقط
const PublicRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFDF5]">
        <Loader2 className="animate-spin text-orange-500" size={40} />
      </div>
    )
  }

  if (user) {
    return <Navigate to={isAdmin ? "/dashboard" : "/"} replace />
  }

  return children
}

export default function AppRoutes() {
  return (
    <Layout>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />

        <Route
          path="/auth"
          element={
            <PublicRoute>
              <AuthPage />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute isAdminRequired={true}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-300">404</h1>
                <p className="text-gray-500 mt-4">Page not found</p>
              </div>
            </div>
          }
        />
      </Routes>
    </Layout>
  )
}
