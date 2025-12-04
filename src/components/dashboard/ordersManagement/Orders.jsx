import { ShoppingCart, Loader2, AlertCircle, RefreshCw, X } from "lucide-react"
import { useOrdersManagement } from "../../../hooks/useOrdersManagement"
import OrdersFilter from "./OrdersFilter"
import OrdersTable from "./OrdersTable"
import OrderDetailsModal from "./OrderDetailsModal"

export default function Orders() {
  const {
    filteredOrders,
    loading,
    error,
    setError,
    filter,
    setFilter,
    selectedOrder,
    setSelectedOrder,
    fetchOrders,
    updateOrderStatus,
    getOrdersCount,
  } = useOrdersManagement()

  // Loading State
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 min-h-screen">
        <div className="text-center">
          <Loader2
            className="animate-spin mx-auto mb-4 text-orange-500"
            size={48}
          />
          <p className="text-gray-600 font-medium">Loading Orders...</p>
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
            <ShoppingCart className="text-orange-500" />
            Orders Management
          </h1>
          <p className="text-gray-500 text-sm">إدارة الطلبات</p>
        </div>
        <button
          onClick={fetchOrders}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <OrdersFilter
        filter={filter}
        onFilterChange={setFilter}
        getOrdersCount={getOrdersCount}
      />

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Orders Table */}
      <OrdersTable
        orders={filteredOrders}
        onViewOrder={setSelectedOrder}
        onStatusChange={updateOrderStatus}
      />

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={updateOrderStatus}
        />
      )}
    </div>
  )
}
