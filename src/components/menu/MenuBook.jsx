import { useMemo } from "react"
import MenuCategory from "./MenuCategory"
import { getCategoryInfo } from "../../hooks/useProducts"
import { Coffee, SearchX } from "lucide-react"
import ProductCard from "../shared/ProductCard"

export default function MenuBook({
  products,
  activeCategory,
  searchQuery,
  sortBy,
}) {
  // Group products by category
  const groupedProducts = useMemo(() => {
    if (!products) return {}

    return products.reduce((acc, product) => {
      const category = product.category || "other"
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(product)
      return acc
    }, {})
  }, [products])

  // Sort products
  const sortProducts = (items) => {
    switch (sortBy) {
      case "price-low":
        return [...items].sort((a, b) => a.price - b.price)
      case "price-high":
        return [...items].sort((a, b) => b.price - a.price)
      case "popular":
        return [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0))
      default:
        return items
    }
  }

  // No products found
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-orange-100 rounded-full mb-6">
          {searchQuery ? (
            <SearchX size={48} className="text-orange-400" />
          ) : (
            <Coffee size={48} className="text-orange-400" />
          )}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          {searchQuery ? "No results found" : "No products available"}
        </h3>
        <p className="text-gray-500 max-w-md mx-auto">
          {searchQuery
            ? `We couldn't find any items matching "${searchQuery}". Try a different search term.`
            : "Check back later for our delicious menu items!"}
        </p>
      </div>
    )
  }

  // Single category view
  if (activeCategory !== "all") {
    const categoryProducts = sortProducts(products)
    const categoryInfo = getCategoryInfo(activeCategory)

    return (
      <section>
        {/* Category Header */}
        <div className="text-center mb-10">
          <span className="inline-block w-12 h-12 rounded-full overflow-hidden">
            <img
              className="w-full object-cover"
              src={categoryInfo.imageUrl}
              alt=""
            />
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {categoryInfo.name}
          </h2>
          <p className="text-gray-500">{categoryInfo.nameAr}</p>
          <p className="mt-2 text-sm text-orange-600 font-medium">
            {categoryProducts.length} items available
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    )
  }

  // All categories view
  const categoryOrder = ["hot-drinks", "cold-drinks", "desserts"]

  return (
    <div className="space-y-16">
      {categoryOrder.map((category) => {
        const categoryProducts = groupedProducts[category]
        if (!categoryProducts || categoryProducts.length === 0) return null

        return (
          <MenuCategory
            key={category}
            category={category}
            products={sortProducts(categoryProducts)}
          />
        )
      })}

      {/* Handle any uncategorized products */}
      {Object.keys(groupedProducts)
        .filter((cat) => !categoryOrder.includes(cat))
        .map((category) => (
          <MenuCategory
            key={category}
            category={category}
            products={sortProducts(groupedProducts[category])}
          />
        ))}
    </div>
  )
}
