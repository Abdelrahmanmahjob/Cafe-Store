import { useEffect } from "react"
import { Link } from "react-router-dom"
import { getStatusInfo } from "../../hooks/useOrders"
import { getCategoryInfo } from "../../hooks/useProducts"
import OrderTimeline from "./OrderTimeline"
import {
  X,
  Coffee,
  MapPin,
  Phone,
  User,
  CreditCard,
  Calendar,
  Clock,
  FileText,
  RotateCcw,
  MessageCircle,
} from "lucide-react"

export default function OrderDetails({ order, onClose }) {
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

  // Calculate subtotal
  const subtotal =
    order.order_items?.reduce(
      (sum, item) =>
        sum +
        (item.unitPrice || item.unit_price || item.price || 0) * item.quantity,
      0,
    ) || 0

  return (
    <div className="order-modal">
      {/* Backdrop */}
      <div className="order-modal-backdrop" onClick={onClose} />

      {/* Content */}
      <div className="order-modal-content custom-scrollbar">
        {/* Header */}
        <div className="sticky top-0 bg-linear-to-r from-orange-500 to-amber-500 p-6 text-white z-50">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-white p-1 rounded-lg flex items-center justify-center">
              <img
                className="w-full object-cover"
                src="/imgs/Logo.svg"
                alt=""
              />
            </div>
            <h2 className="text-md font-bold text-white">
              #{order.name ? order.name.slice(0, 3).toUpperCase() : "ORD"}-
              {order.id.slice(0, 5).toUpperCase()}
            </h2>{" "}
          </div>

          <div className="flex items-center flex-wrap gap-3 sm:gap-2 text-sm text-white/80">
            <span className="flex items-center gap-1 mt-1">
              <Calendar size={14} /> {formatDate(order.created_at)}
            </span>
            <span>•</span>

            <span className="flex items-center gap-1">
              <Clock size={14} />
              {formatTime(order.created_at)}
            </span>
          </div>

          {/* Status Badge */}
          <div
            className={`inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm`}
          >
            <span className="text-lg">{statusInfo.icon}</span>
            <span className="font-semibold">{statusInfo.label}</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="px-6 py-4 border-b border-orange-100">
          <OrderTimeline status={order.status} createdAt={order.created_at} />
        </div>

        {/* Order Items */}
        <div className="p-6 border-b border-orange-100">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-xl">🛒</span>
            Order Items
          </h3>

          <div className="space-y-3">
            {order.order_items?.map((item) => {
              const category = getCategoryInfo(item.products?.category)

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row text-center sm:text-left items-center gap-4 p-3 bg-orange-50 rounded-2xl"
                >
                  {item.products?.image_url ? (
                    <img
                      src={item.products.image_url}
                      alt={item.products.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Coffee size={24} className="text-orange-400" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">
                      {item.products?.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 bg-white rounded-full text-gray-600">
                        {category.icon} {category.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        × {item.quantity}
                      </span>
                    </div>
                  </div>

                  <div className="text-center sm:text-right">
                    <p className="font-bold text-orange-600">
                      $
                      {(
                        (item.unitPrice || item.unit_price || item.price || 0) *
                        item.quantity
                      ).toFixed(2)}{" "}
                    </p>
                    <p className="text-xs text-gray-400">
                      $
                      {(
                        item.unitPrice ||
                        item.unit_price ||
                        item.price ||
                        0
                      ).toFixed(2)}{" "}
                      each{" "}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="p-6 border-b border-orange-100 space-y-4">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-xl">📋</span>
            Order Details
          </h3>

          {order.name && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <User size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-900">{order.name}</p>
              </div>
            </div>
          )}

          {order.phone && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Phone size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium text-gray-900">{order.phone}</p>
              </div>
            </div>
          )}

          {order.delivery_option === "delivery" && order.delivery_address && (
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Delivery Address</p>
                <p className="font-medium text-gray-900">
                  {order.delivery_address}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
              <CreditCard size={18} className="text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Payment Method</p>
              <p className="font-medium text-gray-900 capitalize">
                {order.payment_method || "Cash on Delivery"}
              </p>
            </div>
          </div>

          {order.notes && (
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                <FileText size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Notes</p>
                <p className="font-medium text-gray-900">{order.notes}</p>
              </div>
            </div>
          )}
        </div>

        {/* Price Summary */}
        <div className="p-6 border-b border-orange-100">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-xl">💰</span>
            Payment Summary
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span>
                {order.delivery_option === "pickup"
                  ? "Pickup"
                  : subtotal >= 25
                    ? "Free"
                    : "$3.99"}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-dashed border-orange-200">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-orange-600">
                ${(order.totalPrice || order.total_price || 0).toFixed(2)}{" "}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 space-y-3">
          {order.status === "delivered" && (
            <button className="reorder-btn w-full py-3 text-white font-semibold rounded-xl flex items-center justify-center gap-2">
              <RotateCcw size={20} />
              Reorder
            </button>
          )}

          <button className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors">
            <MessageCircle size={20} />
            Need Help?
          </button>

          <Link
            to="/menu"
            className="block text-center text-orange-600 hover:text-orange-700 font-medium mt-4"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
