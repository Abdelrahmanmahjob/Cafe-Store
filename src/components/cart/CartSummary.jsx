import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import { useAuth } from "../../context/AuthContext"
import CartCoupon from "./CartCoupon"
import {
  ShoppingBag,
  CreditCard,
  Truck,
  Shield,
  ArrowRight,
  Clock,
  Gift,
} from "lucide-react"

export default function CartSummary() {
  const { cart, cartTotal, cartCount } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [appliedCoupon, setAppliedCoupon] = useState(null)

  // Calculate discounts
  const subtotal = cartTotal
  const deliveryFee = subtotal >= 25 ? 0 : 3.99
  const discount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? (subtotal * appliedCoupon.discount) / 100
      : appliedCoupon.discount
    : 0
  const total = subtotal + deliveryFee - discount

  // Estimated time
  const estimatedTime = "25-35 min"

  const handleCheckout = () => {
    if (!user) {
      navigate("/auth", { state: { from: "/cart" } })
      return
    }
    navigate("/checkout")
  }

  return (
    <div className="lg:sticky lg:top-24">
      <div className="summary-card p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-orange-100 rounded-xl">
            <ShoppingBag size={24} className="text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
            <p className="text-sm text-gray-500">{cartCount} items</p>
          </div>
        </div>

        {/* Price breakdown */}
        <div className="space-y-4 py-6 border-y-2 border-dashed border-orange-100">
          {/* Subtotal */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold text-gray-900">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          {/* Delivery */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Delivery</span>
              {deliveryFee === 0 && (
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                  FREE
                </span>
              )}
            </div>
            <span
              className={`font-semibold ${
                deliveryFee === 0 ? "text-green-600" : "text-gray-900"
              }`}
            >
              {deliveryFee === 0 ? "$0.00" : `$${deliveryFee.toFixed(2)}`}
            </span>
          </div>

          {/* Discount */}
          {discount > 0 && (
            <div className="flex justify-between items-center text-green-600">
              <div className="flex items-center gap-2">
                <Gift size={16} />
                <span>Discount ({appliedCoupon.code})</span>
              </div>
              <span className="font-semibold">-${discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        {/* Coupon */}
        <CartCoupon
          onApplyCoupon={setAppliedCoupon}
          appliedCoupon={appliedCoupon}
        />

        {/* Total */}
        <div className="flex justify-between items-center mt-6 pt-6 border-t-2 border-orange-200">
          <div>
            <span className="text-gray-600">Total</span>
            <p className="text-xs text-gray-400">Including all taxes</p>
          </div>
          <span className="text-3xl font-bold text-orange-600">
            ${total.toFixed(2)}
          </span>
        </div>

        {/* Free delivery progress */}
        {deliveryFee > 0 && (
          <div className="mt-6 p-4 bg-orange-50 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-orange-700">
                Add ${(25 - subtotal).toFixed(2)} for free delivery!
              </span>
              <Truck size={18} className="text-orange-500" />
            </div>
            <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((subtotal / 25) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Estimated delivery */}
        <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
          <Clock size={16} />
          <span>Estimated delivery: {estimatedTime}</span>
        </div>

        {/* Checkout button */}
        <button
          onClick={handleCheckout}
          className="checkout-btn cursor-pointer w-full mt-6 py-4 text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          <CreditCard size={22} />
          <span className="text-[14px] sm:text-lg">
            {user ? "Proceed to Checkout" : "Login to Checkout"}
          </span>
          <ArrowRight size={22} />
        </button>

        {/* Trust badges */}
        <div className="mt-6 pt-6 border-t border-orange-100">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <Shield size={24} className="mx-auto text-gray-400 mb-1" />
              <p className="text-xs text-gray-500">Secure Payment</p>
            </div>
            <div className="text-center">
              <Truck size={24} className="mx-auto text-gray-400 mb-1" />
              <p className="text-xs text-gray-500">Fast Delivery</p>
            </div>
            <div className="text-center">
              <Gift size={24} className="mx-auto text-gray-400 mb-1" />
              <p className="text-xs text-gray-500">Gift Wrapping</p>
            </div>
          </div>
        </div>

        {/* Continue shopping */}
        <Link
          to="/menu"
          className="block text-center mt-6 text-orange-600 hover:text-orange-700 font-medium transition-colors"
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  )
}
