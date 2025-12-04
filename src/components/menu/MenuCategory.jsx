import { getCategoryInfo } from "../../hooks/useProducts"
import ProductCard from "../shared/ProductCard"

export default function MenuCategory({ category, products }) {
  const categoryInfo = getCategoryInfo(category)

  if (!products || products.length === 0) {
    return null
  }

  return (
    <section className="mb-12">
      {/* Category Header */}
      <div className="category-divider mb-8">
        <div className="flex flex-col sm:flex-row items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-sm border-2 border-orange-100">
          {/* <span className="text-4xl">{categoryInfo.icon}</span> */}
          <span className="w-12 h-12 rounded-full overflow-hidden">
            <img
              className="w-full object-cover"
              src={categoryInfo.imageUrl}
              alt=""
            />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {categoryInfo.name}
            </h2>
            <p className="text-gray-500">{categoryInfo.nameAr}</p>
          </div>
          <span className="sm:ml-auto px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
            {products.length} items
          </span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  )
}
