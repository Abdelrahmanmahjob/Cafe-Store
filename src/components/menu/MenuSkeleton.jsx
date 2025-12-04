export default function MenuSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Category tabs skeleton */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-12 w-32 bg-orange-100 rounded-xl shrink-0"
          />
        ))}
      </div>

      {/* Search skeleton */}
      <div className="h-14 bg-orange-100 rounded-2xl mb-8" />

      {/* Category title skeleton */}
      <div className="h-10 w-48 bg-orange-100 rounded-lg mb-6" />

      {/* Items grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 border border-orange-100"
          >
            <div className="h-40 bg-orange-100 rounded-xl mb-4" />
            <div className="h-6 bg-orange-100 rounded w-3/4 mb-2" />
            <div className="h-4 bg-orange-100 rounded w-full mb-4" />
            <div className="flex justify-between items-center">
              <div className="h-8 w-20 bg-orange-100 rounded" />
              <div className="h-10 w-28 bg-orange-100 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function MenuItemSkeleton() {
  return (
    <div className="animate-pulse bg-white rounded-2xl p-4 border border-orange-100">
      <div className="h-40 bg-orange-100 rounded-xl mb-4" />
      <div className="h-6 bg-orange-100 rounded w-3/4 mb-2" />
      <div className="h-4 bg-orange-100 rounded w-full mb-4" />
      <div className="flex justify-between items-center">
        <div className="h-8 w-20 bg-orange-100 rounded" />
        <div className="h-10 w-28 bg-orange-100 rounded-xl" />
      </div>
    </div>
  )
}
