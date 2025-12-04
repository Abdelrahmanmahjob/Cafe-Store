import { Link } from "react-router-dom"
import { usePopularProducts } from "../hooks/useProducts"
import ProductCard from "./shared/ProductCard"
import { ArrowRight, Coffee, Loader2, RefreshCw, Sparkles } from "lucide-react"

export default function PopularProducts({ limit = 6 }) {
  const {
    data: products,
    isLoading,
    error,
    refetch,
  } = usePopularProducts(limit)

  // Loading State
  if (isLoading) {
    return (
      <section className="py-20 bg-linear-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Popular Items
            </h2>
            <p className="text-gray-600">Most ordered items this week</p>
          </div>

          {/* Skeleton Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(limit)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-white rounded-3xl p-5 border border-orange-100"
              >
                <div className="h-44 bg-orange-100 rounded-2xl mb-4" />
                <div className="h-6 bg-orange-100 rounded w-3/4 mb-2" />
                <div className="h-4 bg-orange-100 rounded w-full mb-4" />
                <div className="flex justify-between items-center">
                  <div className="h-8 w-20 bg-orange-100 rounded" />
                  <div className="h-10 w-24 bg-orange-100 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Error State
  if (error) {
    return (
      <section className="py-20 bg-linear-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <Coffee size={32} className="text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Couldn't load products
            </h3>
            <p className="text-gray-500 mb-4">
              Something went wrong. Please try again.
            </p>
            <button
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          </div>
        </div>
      </section>
    )
  }

  // Empty State
  if (!products || products.length === 0) {
    return (
      <section className="py-20 bg-linear-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
              <Coffee size={32} className="text-orange-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products yet
            </h3>
            <p className="text-gray-500">
              Check back soon for our delicious menu!
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-linear-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <Sparkles size={24} className="text-orange-500" />
              <span className="text-sm font-medium text-orange-600 uppercase tracking-wider">
                Trending Now
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Popular{" "}
              <span className="relative inline-block">
                Items
                <span className="absolute left-0 -bottom-1 w-full h-1 bg-yellow-400 rounded-full -rotate-1"></span>
              </span>
            </h2>
            <p className="text-gray-600">Most ordered items this week</p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-orange-600 font-semibold rounded-2xl shadow-md hover:shadow-lg hover:bg-orange-50 transition-all duration-300 border border-orange-100"
          >
            View All Menu
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">
            Can't find what you're looking for?
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-colors"
          >
            Browse our full menu
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
