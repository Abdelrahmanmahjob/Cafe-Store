import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import { getCategoryInfo } from "../../hooks/useProducts"
import {
  Plus,
  Minus,
  ShoppingCart,
  Check,
  Coffee,
  Flame,
  Leaf,
  Star,
} from "lucide-react"

export default function ProductCard({ product, index = 0 }) {
  const {
    addToCart,
    isInCart,
    getItemQuantity,
    updateQuantity,
    removeFromCart,
  } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const inCart = isInCart(product.id)
  const quantity = getItemQuantity(product.id)
  const category = getCategoryInfo(product.category)
  const isOutOfStock = product.stock <= 0

  // Handle add to cart with animation
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (isOutOfStock) return

    setIsAdding(true)
    addToCart(product, 1)

    setTimeout(() => {
      setIsAdding(false)
    }, 600)
  }

  // Handle quantity change
  const handleIncrease = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (quantity < product.stock) {
      updateQuantity(product.id, quantity + 1)
    }
  }

  const handleDecrease = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1)
    } else {
      removeFromCart(product.id)
    }
  }

  return (
    <div
      className={`menu-item-card group relative bg-white rounded-3xl overflow-hidden border-2 border-orange-100 hover:border-orange-200 transition-all duration-300 ${
        isOutOfStock ? "opacity-60" : ""
      }`}
      style={{
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Image Section */}
      <Link to={`/menu?product=${product.id}`}>
        <div className="relative h-48 sm:h-52 overflow-hidden bg-linear-to-br from-orange-50 to-amber-50">
          {product.image_url ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Coffee size={48} className="text-orange-200 animate-pulse" />
                </div>
              )}
              <img
                src={product.image_url}
                alt={product.name}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Coffee size={64} className="text-orange-200" />
            </div>
          )}

          {/* Category Badge */}
          <div
            className={`absolute flex items-center top-3 left-3 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-linear-to-r ${category.color} shadow-lg`}
          >
            <span className="mr-1">
              {category.imageUrl ? (
                <img
                  className="w-4 h-4 rounded-full object-cover inline-block"
                  src={category.imageUrl}
                  alt={category.name}
                />
              ) : (
                <span>{category.icon}</span>
              )}
            </span>
            <span>{category.name}</span>
          </div>

          {/* Stock Badge */}
          {isOutOfStock ? (
            <div className="absolute top-3 right-3 px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full">
              Sold Out
            </div>
          ) : product.stock <= 5 ? (
            <div className="absolute top-3 right-3 px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
              <Flame size={12} />
              Only {product.stock} left
            </div>
          ) : null}

          {/* Overlay linear */}
          <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-5">
        {/* Title & Description */}
        <div className="mb-4">
          <Link to={`/menu?product=${product.id}`}>
            <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          {product.description && (
            <p className="text-sm text-gray-500 line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        {/* Tags */}
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">
            <Leaf size={12} />
            Fresh
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-50 text-yellow-700 text-xs rounded-full">
            <Star size={12} className="fill-yellow-500" />
            4.8
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-orange-600">
              ${product.price?.toFixed(2)}
            </span>
            {product.stock > 0 && (
              <span className="text-xs text-gray-400">
                {product.stock} in stock
              </span>
            )}
          </div>

          {/* Cart Actions */}
          {!inCart ? (
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock || isAdding}
              className={`relative cursor-pointer flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                isOutOfStock
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : isAdding
                  ? "bg-green-500 text-white scale-95"
                  : "bg-linear-to-r from-orange-500 to-amber-500 text-white hover:shadow-lg hover:shadow-orange-500/30 hover:scale-105 active:scale-95"
              }`}
            >
              {isAdding ? (
                <>
                  <Check size={18} className="animate-scale-in" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={18} />
                  <span className="hidden sm:inline">Add</span>
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-orange-50 rounded-2xl p-1">
              <button
                onClick={handleDecrease}
                className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl bg-white text-orange-600 hover:bg-orange-100 transition-colors shadow-sm"
              >
                <Minus size={18} />
              </button>
              <span className="w-8 text-center font-bold text-gray-900">
                {quantity}
              </span>
              <button
                onClick={handleIncrease}
                disabled={quantity >= product.stock}
                className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-linear-to-br from-orange-500/10 to-transparent rotate-45" />
      </div>
    </div>
  )
}
