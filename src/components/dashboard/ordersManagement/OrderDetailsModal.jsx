import { useState, useEffect } from "react"
import { ORDER_STATUSES, getStatusInfo } from "./constants/orderStatuses"
import {
  X,
  Package,
  User,
  Phone,
  MapPin,
  CreditCard,
  Calendar,
  Clock,
  FileText,
  Coffee,
  Truck,
  CheckCircle,
  XCircle,
  ShoppingCart,
} from "lucide-react"

export default function OrderDetailsModal({ order, onClose, onStatusChange }) {
  const [isUpdating, setIsUpdating] = useState(false)
  const statusInfo = getStatusInfo(order.status)

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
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

  // Handle status change
  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true)
    await onStatusChange(order.id, newStatus)
    setIsUpdating(false)
  }

  // Calculate subtotal
  const subtotal =
    order.order_items?.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0,
    ) || 0

  // Calculate items count
  const itemsCount =
    order.order_items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-linear-to-r from-orange-500 to-amber-500 p-6 text-white z-10">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <Package size={28} />
            {/* <h2 className="text-md font-bold">Order #{order.id}</h2> */}
            <h2 className="text-md font-bold text-white">
              #{order.name ? order.name.slice(0, 3).toUpperCase() : "ORD"}-
              {order.id.slice(0, 5).toUpperCase()}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{formatDate(order.created_at)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{formatTime(order.created_at)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Package size={14} />
              <span>{itemsCount} items</span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-white/80 text-sm">Status:</span>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm">
              <span className="text-lg">{statusInfo.icon}</span>
              <span className="font-semibold">{statusInfo.label}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-180px)]">
          {/* Quick Status Change */}
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Truck size={18} />
              Update Status
            </h3>
            <div className="flex flex-wrap gap-2">
              {ORDER_STATUSES.map((status) => (
                <button
                  key={status.id}
                  onClick={() => handleStatusChange(status.id)}
                  disabled={isUpdating || order.status === status.id}
                  className={`px-4 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-2 ${
                    order.status === status.id
                      ? `${status.color} ring-2 ring-offset-2 ring-current`
                      : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
                  } disabled:opacity-50`}
                >
                  <span>{status.icon}</span>
                  <span>{status.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Customer Information */}
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <User size={20} className="text-orange-500" />
              Customer Information
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {order.name && (
                <InfoCard
                  icon={<User size={18} className="text-gray-600" />}
                  label="Name"
                  value={order.name}
                />
              )}

              <InfoCard
                icon={<span className="text-gray-600">@</span>}
                label="Email"
                value={order.profiles?.email || "N/A"}
              />

              {order.phone && (
                <InfoCard
                  icon={<Phone size={18} className="text-gray-600" />}
                  label="Phone"
                  value={order.phone}
                />
              )}

              <InfoCard
                icon={<CreditCard size={18} className="text-gray-600" />}
                label="Payment"
                value={order.payment_method || "Cash"}
                capitalize
              />
            </div>

            {/* Delivery Address */}
            {order.delivery_option === "delivery" && order.delivery_address && (
              <div className="mt-4 flex items-start gap-3 p-4 bg-orange-50 rounded-xl border border-orange-100">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                  <MapPin size={18} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-orange-600 font-medium">
                    Delivery Address
                  </p>
                  <p className="font-medium text-gray-900">
                    {order.delivery_address}
                  </p>
                </div>
              </div>
            )}

            {order.delivery_option === "pickup" && (
              <div className="mt-4 flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Package size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-blue-600 font-medium">
                    Store Pickup
                  </p>
                  <p className="font-medium text-gray-900">
                    Customer will pick up from store
                  </p>
                </div>
              </div>
            )}

            {/* Notes */}
            {order.notes && (
              <div className="mt-4 flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                  <FileText size={18} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Order Notes</p>
                  <p className="text-gray-900">{order.notes}</p>
                </div>
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ShoppingCart size={20} className="text-orange-500" />
              Order Items ({itemsCount})
            </h3>

            {order.order_items && order.order_items.length > 0 ? (
              <div className="space-y-3">
                {order.order_items.map((item) => (
                  <OrderItemRow key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Package size={40} className="mx-auto mb-2 text-gray-300" />
                <p>No items found</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="p-4 mb-25 sm:mb-20">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-xl">💰</span>
              Order Summary
            </h3>

            <div className="bg-linear-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-100">
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({itemsCount} items)</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="font-medium">
                    {order.delivery_option === "pickup" ? (
                      <span className="text-blue-600">Pickup</span>
                    ) : subtotal >= 25 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      "$3.99"
                    )}
                  </span>
                </div>

                <div className="pt-3 border-t border-orange-200 flex justify-between items-center">
                  <span className="font-bold text-gray-900 text-lg">Total</span>
                  <span className="text-3xl font-bold text-orange-600">
                    ${order.total_price?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 p-4 flex flex-wrap justify-between items-center">
          {/* <button
            onClick={onClose}
            className="px-6 py-2.5 text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Close
          </button> */}

          <div className="flex gap-2">
            {order.status !== "cancelled" && order.status !== "delivered" && (
              <button
                onClick={() => handleStatusChange("cancelled")}
                disabled={isUpdating}
                className="px-4 py-2.5 bg-red-100 text-red-600 hover:bg-red-200 rounded-xl font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <XCircle size={18} />
                Cancel Order
              </button>
            )}

            {order.status === "pending" && (
              <button
                onClick={() => handleStatusChange("shipped")}
                disabled={isUpdating}
                className="px-4 py-2.5 bg-blue-500 text-white hover:bg-blue-600 rounded-xl font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Truck size={18} />
                Mark as Shipped
              </button>
            )}

            {order.status === "shipped" && (
              <button
                onClick={() => handleStatusChange("delivered")}
                disabled={isUpdating}
                className="px-4 py-2.5 bg-green-500 text-white hover:bg-green-600 rounded-xl font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <CheckCircle size={18} />
                Mark as Delivered
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Sub-components
function InfoCard({ icon, label, value, capitalize = false }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p
          className={`font-medium text-gray-900 ${
            capitalize ? "capitalize" : ""
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  )
}

function OrderItemRow({ item }) {
  return (
    <div className="flex flex-col sm:flex-row text-center sm:text-left items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      {/* Product Image */}
      {item.products?.image_url ? (
        <img
          src={item.products.image_url}
          alt={item.products.name}
          className="w-16 h-16 rounded-xl object-cover shadow-sm"
        />
      ) : (
        <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
          <Coffee size={28} className="text-orange-400" />
        </div>
      )}

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 truncate">
          {item.products?.name || "Unknown Product"}
        </p>
        <p className="text-sm text-gray-500">
          ${item.unit_price?.toFixed(2)} × {item.quantity}
        </p>
        {item.products?.category && (
          <span className="inline-block mt-1 px-2 py-0.5 bg-white rounded-full text-xs text-gray-500">
            {item.products.category}
          </span>
        )}
      </div>

      {/* Item Total */}
      <div className="text-right">
        <p className="font-bold text-orange-600 text-lg">
          ${(item.unit_price * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  )
}
