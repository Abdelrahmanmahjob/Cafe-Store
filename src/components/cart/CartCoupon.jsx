import { useState } from "react"
import { Tag, Check, X, Loader2 } from "lucide-react"

export default function CartCoupon({ onApplyCoupon, appliedCoupon }) {
  const [couponCode, setCouponCode] = useState("")
  const [isApplying, setIsApplying] = useState(false)
  const [error, setError] = useState("")

  // Demo coupon codes
  const validCoupons = {
    COFFEE10: { discount: 10, type: "percent" },
    WELCOME20: { discount: 20, type: "percent" },
    FREE5: { discount: 5, type: "fixed" },
  }

  const handleApply = async () => {
    if (!couponCode.trim()) {
      setError("Please enter a coupon code")
      return
    }

    setIsApplying(true)
    setError("")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const coupon = validCoupons[couponCode.toUpperCase()]

    if (coupon) {
      onApplyCoupon({
        code: couponCode.toUpperCase(),
        ...coupon,
      })
      setCouponCode("")
    } else {
      setError("Invalid coupon code")
    }

    setIsApplying(false)
  }

  const handleRemoveCoupon = () => {
    onApplyCoupon(null)
  }

  if (appliedCoupon) {
    return (
      <div className="mt-4 p-4 bg-green-50 border-2 border-green-200 rounded-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <Check size={20} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-green-800">
                {appliedCoupon.code}
              </p>
              <p className="text-sm text-green-600">
                {appliedCoupon.type === "percent"
                  ? `${appliedCoupon.discount}% off`
                  : `$${appliedCoupon.discount} off`}
              </p>
            </div>
          </div>
          <button
            onClick={handleRemoveCoupon}
            className="p-2 text-green-600 hover:text-red-500 hover:bg-white rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Have a coupon?
      </label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Tag
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={couponCode}
            onChange={(e) => {
              setCouponCode(e.target.value.toUpperCase())
              setError("")
            }}
            placeholder="Enter code"
            className="coupon-input w-full pl-11 pr-4 py-3 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none uppercase tracking-wider"
          />
        </div>
        <button
          onClick={handleApply}
          disabled={isApplying || !couponCode.trim()}
          className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {isApplying ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            "Apply"
          )}
        </button>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
          <X size={14} />
          {error}
        </p>
      )}

      {/* Demo codes hint */}
      <p className="mt-2 text-xs text-gray-400">
        Try: COFFEE10, WELCOME20, or FREE5
      </p>
    </div>
  )
}
