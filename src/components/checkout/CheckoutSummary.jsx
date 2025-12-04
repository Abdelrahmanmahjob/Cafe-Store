import { useCart } from "../../context/CartContext"
import {
  Coffee,
  ShoppingBag,
  Truck,
  Tag,
  Shield,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { useState } from "react"

export default function CheckoutSummary({
  formData,
  discount = 0,
  onPlaceOrder,
  isLoading,
  error,
}) {
  const { cart, cartTotal, cartCount } = useCart()
  const [showItems, setShowItems] = useState(true)

  // Calculate totals
  const subtotal = cartTotal
  const deliveryFee =
    formData.deliveryOption === "delivery" ? (subtotal >= 25 ? 0 : 3.99) : 0
  const total = subtotal + deliveryFee - discount

  return (
    <div className="lg:sticky lg:top-24">
      <div className="checkout-form py-6 px-2.5 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag size={22} className="text-orange-500" />
            Order Summary
          </h2>
          <span className="px-3 py-1 bg-orange-100 text-center text-orange-700 rounded-full text-sm font-medium">
            {cartCount} items
          </span>
        </div>

        {/* Items Toggle */}
        <button
          onClick={() => setShowItems(!showItems)}
          className="w-full flex items-center justify-between py-3 border-b border-orange-100 mb-4"
        >
          <span className="text-sm font-medium text-gray-600">
            {showItems ? "Hide" : "Show"} order items
          </span>
          {showItems ? (
            <ChevronUp size={18} className="text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-400" />
          )}
        </button>

        {/* Items List */}
        {showItems && (
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto custom-scrollbar pr-2">
            {cart.map((item) => (
              <div key={item.id} className="order-summary-item">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Coffee size={24} className="text-orange-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <p className="font-semibold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Price Breakdown */}
        <div className="space-y-3 py-4 border-y border-dashed border-orange-200">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-600">
            <div className="flex items-center gap-2">
              <Truck size={16} />
              <span>Delivery</span>
              {deliveryFee === 0 && formData.deliveryOption === "delivery" && (
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                  FREE
                </span>
              )}
            </div>
            <span className="font-medium">
              {formData.deliveryOption === "pickup"
                ? "Pickup"
                : deliveryFee === 0
                ? "$0.00"
                : `$${deliveryFee.toFixed(2)}`}
            </span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <div className="flex items-center gap-2">
                <Tag size={16} />
                <span>Discount</span>
              </div>
              <span className="font-medium">-${discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        {/* Total */}
        <div className="flex justify-between items-center py-4">
          <div>
            <span className="text-gray-600">Total</span>
            <p className="text-xs text-gray-400">Including all taxes</p>
          </div>
          <span className="text-3xl font-bold text-orange-600">
            ${total.toFixed(2)}
          </span>
        </div>

        {/* Estimated Time */}
        <div className="flex items-center gap-2 py-3 px-4 bg-orange-50 rounded-xl mb-6">
          <Clock size={18} className="text-orange-500" />
          <span className="text-sm text-gray-600">
            Estimated{" "}
            {formData.deliveryOption === "delivery" ? "delivery" : "pickup"}:{" "}
            <span className="font-semibold text-gray-900">
              {formData.deliveryOption === "delivery" ? "30-45 min" : "15 min"}
            </span>
          </span>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {error.message || "Something went wrong. Please try again."}
          </div>
        )}

        {/* Place Order Button */}
        <button
          onClick={onPlaceOrder}
          disabled={isLoading || cart.length === 0}
          className="place-order-btn flex items-center justify-center gap-3"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Shield size={22} />
              <span className="text-sm sm:text-xl">
                Place Order - ${total.toFixed(2)}
              </span>
            </>
          )}
        </button>

        {/* Trust Badges */}
        <div className="mt-6 pt-6 border-t border-orange-100">
          <div className="flex items-center justify-center gap-4 text-gray-400 text-xs">
            <div className="flex items-center gap-1">
              <Shield size={14} />
              <span>Secure</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <div className="flex items-center gap-1">
              <span>🔒</span>
              <span>Encrypted</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <div className="flex items-center gap-1">
              <span>✓</span>
              <span>Verified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
