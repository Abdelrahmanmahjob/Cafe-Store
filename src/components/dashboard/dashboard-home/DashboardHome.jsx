import { SECTIONS } from "../constants/sections"
import { useDashboardStats } from "../../../hooks/useDashboardStats"
import StatCard from "./StatCard"
import AlertCard from "./AlertCard"
import RecentOrdersTable from "./RecentOrdersTable"
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  Loader2,
  AlertCircle,
  Coffee,
} from "lucide-react"

export default function DashboardHome({ onNavigate }) {
  const { stats, recentOrders, loading, error, refetch } = useDashboardStats()

  const statCards = [
    {
      title: "Total Products",
      titleAr: "إجمالي المنتجات",
      value: stats.totalProducts,
      icon: Package,
      lightColor: "bg-blue-50",
      textColor: "text-blue-600",
      onClick: () => onNavigate(SECTIONS.PRODUCTS),
    },
    {
      title: "Total Orders",
      titleAr: "إجمالي الطلبات",
      value: stats.totalOrders,
      icon: ShoppingCart,
      lightColor: "bg-green-50",
      textColor: "text-green-600",
      onClick: () => onNavigate(SECTIONS.ORDERS),
    },
    {
      title: "Total Users",
      titleAr: "إجمالي المستخدمين",
      value: stats.totalUsers,
      icon: Users,
      lightColor: "bg-purple-50",
      textColor: "text-purple-600",
      onClick: () => onNavigate(SECTIONS.USERS),
    },
    {
      title: "Revenue",
      titleAr: "الإيرادات",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      lightColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
  ]

  const alertCards = [
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
    {
      title: "Low Stock Products",
      value: stats.lowStockProducts,
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2
            className="animate-spin mx-auto mb-4 text-orange-500"
            size={40}
          />
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Coffee className="text-orange-500" />
            Dashboard Overview
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome back! Here's what's happening.
          </p>
        </div>
        <button
          onClick={refetch}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <TrendingUp size={18} />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {alertCards.map((alert, index) => (
          <AlertCard key={index} alert={alert} />
        ))}
      </div>

      {/* Recent Orders */}
      <RecentOrdersTable
        orders={recentOrders}
        onViewAll={() => onNavigate(SECTIONS.ORDERS)}
      />
    </div>
  )
}
