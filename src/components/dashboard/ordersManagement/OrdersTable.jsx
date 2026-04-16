import { Package, Eye, ShoppingCart } from "lucide-react"
import OrderStatusBadge from "./OrderStatusBadge"
import OrderItemsPreview from "./OrderItemsPreview"

export default function OrdersTable({ orders, onViewOrder, onStatusChange }) {
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  // Format time
  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="text-center py-12">
          <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No orders found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Order
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Items
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-orange-50/50 transition-colors"
              >
                {/* Order ID */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Package size={18} className="text-orange-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">
                        #
                        {order.name
                          ? order.name.slice(0, 3).toUpperCase()
                          : "ORD"}
                        -{order.id.slice(0, 5).toUpperCase()}
                      </p>
                      <p className="text-sm text-gray-500"></p>
                      <p className="text-xs text-gray-500">
                        {order.delivery_option === "pickup"
                          ? "Pickup"
                          : "Delivery"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Customer */}
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">
                      {order.name || "—"}
                    </p>
                    <p className="text-sm text-gray-500 truncate max-w-[150px]">
                      {order.profiles?.email || "Unknown"}
                    </p>
                  </div>
                </td>

                {/* Items Preview */}
                <td className="px-6 py-4">
                  <OrderItemsPreview items={order.order_items} />
                </td>

                {/* Total */}
                <td className="px-6 py-4">
                  <p className="font-bold text-green-600 text-lg">
                    ${order.total_price?.toFixed(2)}
                  </p>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <OrderStatusBadge
                    status={order.status}
                    onChange={(newStatus) =>
                      onStatusChange(order.id, newStatus)
                    }
                  />
                </td>

                {/* Date */}
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {formatDate(order.created_at)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatTime(order.created_at)}
                    </p>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => onViewOrder(order)}
                    className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors inline-flex items-center gap-1"
                    title="View Details"
                  >
                    <Eye size={18} />
                    <span className="text-sm font-medium hidden sm:inline">
                      View
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
