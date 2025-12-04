import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import { getCategoryInfo } from "../../hooks/useProducts"
import { Plus, Minus, Trash2, Coffee, AlertCircle } from "lucide-react"

export default function CartItem({ item, index }) {
  const { updateQuantity, removeFromCart } = useCart()
  const [isRemoving, setIsRemoving] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const category = getCategoryInfo(item.category)
  const itemTotal = item.price * item.quantity
  const isLowStock = item.stock <= 5

  // Handle remove with animation
  const handleRemove = () => {
    setIsRemoving(true)
    setTimeout(() => {
      removeFromCart(item.id)
    }, 300)
  }

  // Handle quantity changes
  const handleIncrease = () => {
    if (item.quantity < item.stock) {
      updateQuantity(item.id, item.quantity + 1)
    }
  }

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1)
    }
  }

  return (
    <div
      className={`cart-item relative p-4 sm:p-6 border-b-2 border-dashed border-orange-100 last:border-b-0 ${
        isRemoving ? "item-removing" : ""
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex gap-4 sm:gap-6">
        {/* Product Image */}
        <Link
          to={`/menu?product=${item.id}`}
          className="relative shrink-0 w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-linear-to-br from-orange-50 to-amber-50 border-2 border-orange-100 group"
        >
          {item.image_url ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Coffee size={32} className="text-orange-200 animate-pulse" />
                </div>
              )}
              <img
                src={item.image_url}
                alt={item.name}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Coffee size={40} className="text-orange-300" />
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-1 left-1 text-lg">{category.icon}</div>
        </Link>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
            {/* Name & Description */}
            <div className="flex-1 min-w-0">
              <Link
                to={`/menu?product=${item.id}`}
                className="text-lg font-bold text-gray-900 hover:text-orange-600 transition-colors line-clamp-1"
              >
                {item.name}
              </Link>
              {item.description && (
                <p className="text-sm text-gray-500 line-clamp-1 mt-0.5">
                  {item.description}
                </p>
              )}

              {/* Category */}
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="w-4 h-4"
                  />{" "}
                  {category.name}
                </span>

                {/* Low stock warning */}
                {isLowStock && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">
                    <AlertCircle size={12} />
                    Only {item.stock} left
                  </span>
                )}
              </div>
            </div>

            {/* Unit Price */}
            <div className="text-right hidden sm:block">
              <p className="text-sm text-gray-500">Unit price</p>
              <p className="font-semibold text-gray-900">
                ${item.price.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Bottom row: Quantity & Total */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4">
            {/* Quantity Controls */}
            <div className="quantity-control">
              <button
                onClick={handleDecrease}
                disabled={item.quantity <= 1}
                className="quantity-btn"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="quantity-value">{item.quantity}</span>
              <button
                onClick={handleIncrease}
                disabled={item.quantity >= item.stock}
                className="quantity-btn"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Price & Remove */}
            <div className="flex items-center gap-4">
              {/* Mobile unit price */}
              <div className="sm:hidden text-sm text-gray-500">
                ${item.price.toFixed(2)} each
              </div>

              {/* Total */}
              <div className="text-right">
                <p className="text-lg sm:text-xl font-bold text-orange-600">
                  ${itemTotal.toFixed(2)}
                </p>
              </div>

              {/* Remove button */}
              <button
                onClick={handleRemove}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300"
                aria-label="Remove item"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
