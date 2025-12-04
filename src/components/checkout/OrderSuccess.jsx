import { Link } from "react-router-dom"
import {
  CheckCircle,
  Package,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Home,
  Coffee,
} from "lucide-react"

export default function OrderSuccess({ order, formData }) {
  // Generate random confetti colors
  const confettiColors = ["#f97316", "#fbbf24", "#34d399", "#60a5fa", "#f472b6"]

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Confetti Effect */}
        <div className="relative inline-block mb-8">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                backgroundColor: confettiColors[i % confettiColors.length],
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            />
          ))}

          {/* Success Icon */}
          <div className="success-icon w-20 h-20 sm:w-28 sm:h-28 bg-linear-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
            <CheckCircle size={56} className="text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-4xl font-bold text-gray-900 mb-3">
          Order Confirmed! 🎉
        </h1>
        <p className="text-gray-500 mb-8">
          Thank you for your order. We're preparing it with love!
        </p>

        {/* Order Details Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-orange-100 text-left mb-8">
          {/* Order Number */}
          <div className="text-center pb-6 border-b border-dashed border-orange-200">
            <p className="text-sm text-gray-500 mb-1">Order Number</p>
            <p className="text-2xl font-bold text-orange-600">
              #{order?.id || "000000"}
            </p>
          </div>

          {/* Order Info */}
          <div className="py-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center gap-4">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
                <Package size={20} className="text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Order Status</p>
                <p className="text-sm text-gray-500">
                  Your order is being prepared
                </p>
              </div>
              <span className="ml-auto px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-medium rounded-full">
                Pending
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                <Clock size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Estimated Time</p>
                <p className="text-sm text-gray-500">
                  {formData?.deliveryOption === "delivery"
                    ? "30-45 minutes"
                    : "15 minutes"}
                </p>
              </div>
            </div>

            {formData?.deliveryOption === "delivery" && formData?.address && (
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    Delivery Address
                  </p>
                  <p className="text-sm text-gray-500">{formData.address}</p>
                </div>
              </div>
            )}

            {formData?.phone && (
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Contact</p>
                  <p className="text-sm text-gray-500">{formData.phone}</p>
                </div>
              </div>
            )}
          </div>

          {/* Total */}
          <div className="pt-6 border-t border-dashed border-orange-200 flex justify-between items-center">
            <span className="text-gray-600">Total Paid</span>
            <span className="text-2xl font-bold text-orange-600">
              ${order?.total_price?.toFixed(2) || "0.00"}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/my-orders"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
          >
            <Package size={20} />
            <span>Track Order</span>
            <ArrowRight size={20} />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
          >
            <Home size={20} />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Fun Message */}
        <div className="mt-8 p-4 bg-orange-50 rounded-2xl border-2 border-dashed border-orange-200">
          <div className="flex items-center justify-center gap-2">
            <Coffee size={20} className="text-orange-500" />
            <p className="text-sm text-orange-700">
              Your coffee is being brewed with ❤️
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
