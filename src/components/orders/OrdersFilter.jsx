import { useRef, useEffect } from "react"
import { ORDER_STATUSES } from "../../hooks/useOrders"

export default function OrdersFilter({
  activeFilter,
  onFilterChange,
  ordersCounts,
}) {
  const activeTabRef = useRef(null)
  const tabsRef = useRef(null)

  // Scroll to active tab
  useEffect(() => {
    if (activeTabRef.current && tabsRef.current) {
      const container = tabsRef.current
      const activeTab = activeTabRef.current
      const containerWidth = container.offsetWidth
      const tabLeft = activeTab.offsetLeft
      const tabWidth = activeTab.offsetWidth

      container.scrollTo({
        left: tabLeft - containerWidth / 2 + tabWidth / 2,
        behavior: "smooth",
      })
    }
  }, [activeFilter])

  const filters = [
    { id: "all", label: "All Orders", icon: "📋" },
    ...Object.values(ORDER_STATUSES).map((status) => ({
      id: status.id,
      label: status.label,
      icon: status.icon,
    })),
  ]

  return (
    <div className="mb-8">
      {/* Gradient fades */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-linear-to-r from-[#fef7ed] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-linear-to-l from-[#fef7ed] to-transparent z-10 pointer-events-none" />

        {/* Tabs */}
        <div
          ref={tabsRef}
          className="flex gap-3 overflow-x-auto pb-2 px-2 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id
            const count = ordersCounts[filter.id] || 0

            return (
              <button
                key={filter.id}
                ref={isActive ? activeTabRef : null}
                onClick={() => onFilterChange(filter.id)}
                className={`filter-tab flex items-center gap-2 ${
                  isActive ? "active" : ""
                }`}
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
