export default function OrdersSkeleton({ count = 3 }) {
  return (
    <div className="space-y-4">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="animate-pulse bg-white rounded-3xl p-6 border-2 border-orange-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl" />
              <div>
                <div className="h-5 w-24 bg-orange-100 rounded mb-2" />
                <div className="h-4 w-36 bg-orange-100 rounded" />
              </div>
            </div>
            <div className="h-8 w-24 bg-orange-100 rounded-full" />
          </div>

          {/* Items */}
          <div className="flex items-center gap-4 py-4 border-y border-dashed border-orange-100">
            <div className="flex -space-x-2">
              {[...Array(3)].map((_, j) => (
                <div
                  key={j}
                  className="w-10 h-10 bg-orange-100 rounded-xl border-2 border-white"
                />
              ))}
            </div>
            <div className="flex-1">
              <div className="h-4 bg-orange-100 rounded w-3/4 mb-2" />
              <div className="h-3 bg-orange-100 rounded w-1/4" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-4">
              <div className="h-4 w-20 bg-orange-100 rounded" />
              <div className="h-4 w-16 bg-orange-100 rounded" />
            </div>
            <div className="h-6 w-20 bg-orange-100 rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}
