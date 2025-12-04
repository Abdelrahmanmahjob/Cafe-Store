import { Coffee } from "lucide-react"

export default function OrderItemsPreview({ items }) {
  const itemsCount = items?.reduce((sum, item) => sum + item.quantity, 0) || 0
  const displayItems = items?.slice(0, 3) || []
  const remainingCount = (items?.length || 0) - 3

  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {displayItems.map((item, idx) => (
          <div key={item.id}>
            {item.products?.image_url ? (
              <img
                src={item.products.image_url}
                alt=""
                className="w-8 h-8 rounded-lg border-2 border-white object-cover"
                style={{ zIndex: 3 - idx }}
              />
            ) : (
              <div
                className="w-8 h-8 rounded-lg border-2 border-white bg-orange-100 flex items-center justify-center"
                style={{ zIndex: 3 - idx }}
              >
                <Coffee size={12} className="text-orange-400" />
              </div>
            )}
          </div>
        ))}

        {remainingCount > 0 && (
          <div className="w-8 h-8 rounded-lg border-2 border-white bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
            +{remainingCount}
          </div>
        )}
      </div>

      <span className="text-sm text-gray-500">
        {itemsCount} {itemsCount === 1 ? "item" : "items"}
      </span>
    </div>
  )
}
