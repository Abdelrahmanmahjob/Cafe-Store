import { Link } from "react-router-dom"
import { ShoppingBag, Coffee, ArrowRight, Sparkles } from "lucide-react"

export default function CartEmpty() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Animated Icon */}
        <div className="relative inline-block mb-8">
          <div className="empty-cart-icon">
            <div className="w-32 h-32 mx-auto bg-linear-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center">
              <ShoppingBag size={56} className="text-orange-400" />
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center animate-bounce">
            <Coffee size={16} className="text-orange-600" />
          </div>
          <div className="absolute -bottom-1 -left-3 w-6 h-6 bg-amber-200 rounded-full animate-pulse" />
        </div>

        {/* Text */}
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Looks like you haven't added any delicious items yet. Let's fix that!
          Browse our menu and find something you'll love.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
          >
            <Sparkles size={20} />
            <span>Explore Menu</span>
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Fun message */}
        <div className="mt-12 p-4 bg-orange-50 rounded-2xl border-2 border-dashed border-orange-200">
          <p className="text-sm text-orange-700">
            💡 <span className="font-medium">Pro tip:</span> Our Cappuccino is a
            customer favorite!
          </p>
        </div>
      </div>
    </div>
  )
}
