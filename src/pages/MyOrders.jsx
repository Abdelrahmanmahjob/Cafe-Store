import { useState, useMemo } from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useUserOrders, ORDER_STATUSES } from "../hooks/useOrders"
import OrdersHeader from "../components/orders/OrdersHeader"
import OrdersFilter from "../components/orders/OrdersFilter"
import OrderCard from "../components/orders/OrderCard"
import OrdersEmpty from "../components/orders/OrdersEmpty"
import OrdersSkeleton from "../components/orders/OrdersSkeleton"
import { AlertCircle, RefreshCw } from "lucide-react"
import "../styles/orders.css"

export default function MyOrders() {
  const { user, loading: authLoading } = useAuth()
  const [activeFilter, setActiveFilter] = useState("all")

  // Fetch orders
  const {
    data: orders,
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useUserOrders()

  // Filter orders
  const filteredOrders = useMemo(() => {
    if (!orders) return []
    if (activeFilter === "all") return orders
    return orders.filter((order) => order.status === activeFilter)
  }, [orders, activeFilter])

  // Calculate counts for each status
  const ordersCounts = useMemo(() => {
    if (!orders) return { all: 0 }

    const counts = { all: orders.length }
    Object.keys(ORDER_STATUSES).forEach((status) => {
      counts[status] = orders.filter((o) => o.status === status).length
    })
    return counts
  }, [orders])

  // Auth loading
  if (authLoading) {
    return (
      <div className="orders-page py-8">
        <div className="max-w-4xl mx-auto px-4">
          <OrdersSkeleton />
        </div>
      </div>
    )
  }

  // Not authenticated
  if (!user) {
    return <Navigate to="/auth" state={{ from: "/my-orders" }} replace />
  }

  // Loading
  if (isLoading) {
    return (
      <div className="orders-page py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <OrdersHeader
            ordersCount={0}
            onRefresh={refetch}
            isRefreshing={false}
          />
          <OrdersSkeleton />
        </div>
      </div>
    )
  }

  // Error
  if (error) {
    console.log(error)
    return (
      <div className="orders-page py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <OrdersHeader
            ordersCount={0}
            onRefresh={refetch}
            isRefreshing={isRefetching}
          />

          <div className="bg-white rounded-3xl p-8 text-center border-2 border-red-100">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-red-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Couldn't load orders
            </h3>
            <p className="text-gray-500 mb-6">
              Something went wrong. Please try again.
            </p>
            <button
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="orders-page py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Header */}
        <OrdersHeader
          ordersCount={orders?.length || 0}
          onRefresh={refetch}
          isRefreshing={isRefetching}
        />

        {/* Filters */}
        {orders && orders.length > 0 && (
          <OrdersFilter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            ordersCounts={ordersCounts}
          />
        )}

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <OrdersEmpty filterActive={activeFilter !== "all"} />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}

        {/* Load More (for future pagination) */}
        {filteredOrders.length > 0 && filteredOrders.length >= 10 && (
          <div className="text-center mt-8">
            <button className="px-6 py-3 bg-white border-2 border-orange-200 text-orange-600 font-semibold rounded-xl hover:bg-orange-50 transition-colors">
              Load More Orders
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
