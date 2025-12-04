import { useRef, useEffect } from "react"
import { getCategoryInfo } from "../../hooks/useProducts"

export default function CategoryTabs({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  const tabsRef = useRef(null)
  const activeTabRef = useRef(null)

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
  }, [activeCategory])

  return (
    <div className="relative mb-8">
      {/* linear fades */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-linear-to-r from-[#fffbf5] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-linear-to-l from-[#fffbf5] to-transparent z-10 pointer-events-none" />

      {/* Tabs container */}
      <div
        ref={tabsRef}
        className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 px-2 scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* All category */}
        <button
          ref={activeCategory === "all" ? activeTabRef : null}
          onClick={() => onCategoryChange("all")}
          className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all duration-300 shrink-0 ${
            activeCategory === "all"
              ? "bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 scale-105"
              : "bg-white text-gray-700 hover:bg-orange-50 border-2 border-orange-100 hover:border-orange-200"
          }`}
        >
          <span className="text-lg">📋</span>
          <span className="hidden sm:inline">All Items</span>
          <span className="sm:hidden">All</span>
        </button>

        {/* Category tabs */}
        {categories.map((categoryId) => {
          const category = getCategoryInfo(categoryId)
          const isActive = activeCategory === categoryId

          return (
            <button
              key={categoryId}
              ref={isActive ? activeTabRef : null}
              onClick={() => onCategoryChange(categoryId)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all duration-300 shrink-0 ${
                isActive
                  ? `bg-linear-to-r ${category.color} text-white shadow-lg scale-105`
                  : "bg-white text-gray-700 hover:bg-orange-50 border-2 border-orange-100 hover:border-orange-200"
              }`}
            >
              <span className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  className="w-full object-cover"
                  src={category.imageUrl}
                  alt=""
                />
              </span>
              <span className="hidden sm:inline">{category.name}</span>
              <span className="sm:hidden">{category.nameAr}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
