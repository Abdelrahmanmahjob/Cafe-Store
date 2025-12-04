import { Link } from "react-router-dom"
import { ShoppingCart, ArrowLeft, Trash2 } from "lucide-react"
import { useCart } from "../../context/CartContext"

export default function CartHeader() {
  const { cartCount, clearCart, cart } = useCart()

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      clearCart()
    }
  }

  return (
    <div className="mb-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-orange-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link to="/menu" className="hover:text-orange-600 transition-colors">
          Menu
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Cart</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Back button */}
          <Link
            to="/menu"
            className="p-3 bg-white rounded-xl border-2 border-orange-100 hover:border-orange-300 text-gray-600 hover:text-orange-600 transition-all duration-300 hover:shadow-md"
          >
            <ArrowLeft size={20} />
          </Link>

          {/* Title */}
          <div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:inline-block p-2 bg-linear-to-br from-orange-500 to-amber-500 rounded-xl text-white">
                <ShoppingCart size={24} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Shopping Cart
              </h1>
            </div>
            <p className="text-gray-500 mt-1 sm:ml-12">
              {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>
        </div>

        {/* Clear cart button */}
        {cart.length > 0 && (
          <button
            onClick={handleClearCart}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-300 self-start sm:self-auto"
          >
            <Trash2 size={18} />
            <span className="font-medium">Clear Cart</span>
          </button>
        )}
      </div>
    </div>
  )
}
