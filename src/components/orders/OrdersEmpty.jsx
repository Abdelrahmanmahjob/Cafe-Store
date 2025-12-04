import { Link } from "react-router-dom"
import { Package, ShoppingBag, ArrowRight, Coffee } from "lucide-react"

export default function OrdersEmpty({ filterActive }) {
  return (
    <div className="text-center py-16 px-4">
      {/* Animated Icon */}
      <div className="relative inline-block mb-8">
        <div className="empty-orders-icon">
          <div className="w-32 h-32 bg-linear-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mx-auto">
            <Package size={56} className="text-orange-400" />
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center animate-bounce">
          <Coffee size={16} className="text-orange-600" />
        </div>
      </div>

      {/* Text */}
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
        {filterActive ? "No orders found" : "No orders yet"}
      </h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        {filterActive
          ? "Try changing your filter to see more orders."
          : "Looks like you haven't placed any orders yet. Start exploring our delicious menu!"}
      </p>

      {/* CTA */}
      {!filterActive && (
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
        >
          <ShoppingBag size={20} />
          <span>Browse Menu</span>
          <ArrowRight size={20} />
        </Link>
      )}

      {/* Fun message */}
      <div className="mt-12 p-4 bg-orange-50 rounded-2xl border-2 border-dashed border-orange-200 max-w-sm mx-auto">
        <p className="text-sm text-orange-700">
          🎁 <span className="font-medium">First order?</span> Get 20% off with
          code <span className="font-bold">WELCOME20</span>
        </p>
      </div>
    </div>
  )
}
