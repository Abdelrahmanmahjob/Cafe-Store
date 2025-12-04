import { Link } from "react-router-dom"
import { Package, ArrowLeft, RefreshCw } from "lucide-react"

export default function OrdersHeader({ ordersCount, onRefresh, isRefreshing }) {
  return (
    <div className="mb-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-orange-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">My Orders</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="p-3 bg-white rounded-xl border-2 border-orange-100 hover:border-orange-300 text-gray-600 hover:text-orange-600 transition-all duration-300 hover:shadow-md"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block p-2 bg-linear-to-br from-orange-500 to-amber-500 rounded-xl text-white">
                <Package size={28} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                My Orders
              </h1>
            </div>
            <p className="text-gray-500 mt-1 sm:ml-12">
              {ordersCount} {ordersCount === 1 ? "order" : "orders"} found
            </p>
          </div>
        </div>

        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-orange-100 hover:border-orange-300 text-gray-700 hover:text-orange-600 rounded-xl transition-all duration-300 disabled:opacity-50"
        >
          <RefreshCw size={18} className={isRefreshing ? "animate-spin" : ""} />
          <span className="font-medium">Refresh</span>
        </button>
      </div>
    </div>
  )
}
