import { useState } from "react"
import { getStatusInfo } from "../../hooks/useOrders"
import OrderDetails from "./OrderDetails"
import {
  Calendar,
  Clock,
  ChevronRight,
  Coffee,
  MapPin,
  CreditCard,
} from "lucide-react"

export default function OrderCard({ order }) {
  const [showDetails, setShowDetails] = useState(false)
  const statusInfo = getStatusInfo(order.status)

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

  // Get items preview (first 3 items)
  const itemsPreview = order.order_items?.slice(0, 3) || []
  const remainingItems = (order.order_items?.length || 0) - 3

  // Calculate items count
  const itemsCount =
    order.order_items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  return (
    <>
      <div
        className="order-card p-5 sm:p-6 cursor-pointer"
        onClick={() => setShowDetails(true)}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex sm:items-center gap-3">
            <div className="w-9 h-9 bg-white p-1 rounded-lg flex items-center justify-center">
              <img
                className="w-full object-cover"
                src="/imgs/Logo.svg"
                alt=""
              />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">
                #{order.name ? order.name.slice(0, 3).toUpperCase() : "ORD"}-
                {order.id.slice(0, 5).toUpperCase()}
              </h3>
              <div className="flex items-center flex-wrap gap-3 sm:gap-2 text-sm text-gray-500">
                <span className="flex items-center gap-1 mt-1">
                  <Calendar size={14} /> {formatDate(order.created_at)}
                </span>
                <span>•</span>

                <span className="flex items-center gap-1 mt-1">
                  <Clock size={14} />
                  {formatTime(order.created_at)}
                </span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div
            className={`status-badge ${statusInfo.bgColor} ${statusInfo.textColor}`}
          >
            <span>{statusInfo.icon}</span>
            <span>{statusInfo.label}</span>
          </div>
        </div>

        {/* Order Items Preview */}
        <div className="flex items-center gap-4 py-4 border-y border-dashed border-orange-100">
          <div className="order-items-preview">
            {itemsPreview.map((item, index) => (
              <div key={item.id}>
                {item.products?.image_url ? (
                  <img
                    src={item.products.image_url}
                    alt={item.products.name}
                    className="order-item-thumb"
                    style={{ zIndex: itemsPreview.length - index }}
                  />
                ) : (
                  <div
                    className="order-item-thumb bg-orange-100 flex items-center justify-center"
                    style={{ zIndex: itemsPreview.length - index }}
                  >
                    <Coffee size={16} className="text-orange-400" />
                  </div>
                )}
              </div>
            ))}
            {remainingItems > 0 && (
              <div className="order-item-more">+{remainingItems}</div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-600 truncate">
              {order.order_items?.map((item) => item.products?.name).join(", ")}
            </p>
            <p className="text-xs text-gray-400">
              {itemsCount} {itemsCount === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            {/* Delivery Type */}
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin size={14} />
              <span>
                {order.delivery_option === "pickup" ? "Pickup" : "Delivery"}
              </span>
            </div>

            {/* Payment Method */}
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <CreditCard size={14} />
              <span className="capitalize">
                {order.payment_method || "Cash"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="sm:text-xl font-bold text-orange-600">
              ${order.totalPrice?.toFixed(2)}
            </span>
            <ChevronRight size={20} className="text-gray-400 hidden sm:block" />
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {showDetails && (
        <OrderDetails order={order} onClose={() => setShowDetails(false)} />
      )}
    </>
  )
}
