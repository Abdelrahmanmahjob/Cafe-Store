export default function CartSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart items skeleton */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl p-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex gap-4 p-4 border-b border-gray-100 last:border-0"
              >
                <div className="w-24 h-24 bg-orange-100 rounded-2xl" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 bg-orange-100 rounded w-1/2" />
                  <div className="h-4 bg-orange-100 rounded w-3/4" />
                  <div className="flex justify-between">
                    <div className="h-10 w-28 bg-orange-100 rounded-xl" />
                    <div className="h-8 w-20 bg-orange-100 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary skeleton */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-6 space-y-4">
            <div className="h-8 bg-orange-100 rounded w-1/2" />
            <div className="space-y-3 pt-4">
              <div className="flex justify-between">
                <div className="h-4 bg-orange-100 rounded w-20" />
                <div className="h-4 bg-orange-100 rounded w-16" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 bg-orange-100 rounded w-24" />
                <div className="h-4 bg-orange-100 rounded w-16" />
              </div>
            </div>
            <div className="h-12 bg-orange-100 rounded-2xl mt-6" />
            <div className="h-14 bg-orange-200 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  )
}
