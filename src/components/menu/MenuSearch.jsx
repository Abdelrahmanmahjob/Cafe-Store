import { useState, useEffect, useRef } from "react"
import { Search, X, SlidersHorizontal } from "lucide-react"

export default function MenuSearch({
  searchQuery,
  onSearchChange,
  showFilters,
  onToggleFilters,
  inStockOnly,
  onInStockChange,
  sortBy,
  onSortChange,
}) {
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef(null)

  // Clear search
  const handleClear = () => {
    onSearchChange("")
    inputRef.current?.focus()
  }

  // Keyboard shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        inputRef.current?.blur()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="mb-8 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <div
          className={`relative flex items-center bg-white rounded-2xl border-2 transition-all duration-300 ${
            isFocused
              ? "border-orange-400 shadow-lg shadow-orange-500/10"
              : "border-orange-100 hover:border-orange-200"
          }`}
        >
          <Search
            size={20}
            className={`absolute left-4 transition-colors duration-300 ${
              isFocused ? "text-orange-500" : "text-gray-400"
            }`}
          />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search menu items..."
            className="w-full py-4 pl-12 pr-24 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none"
          />

          {/* Clear button */}
          {searchQuery && (
            <button
              onClick={handleClear}
              className="absolute right-16 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={18} />
            </button>
          )}

          {/* Keyboard shortcut hint */}
          <div className="absolute right-4 hidden sm:flex items-center gap-1 text-xs text-gray-400">
            <kbd className="px-2 py-1 bg-gray-100 rounded-md font-mono">⌘K</kbd>
          </div>

          {/* Filter toggle (mobile) */}
          <button
            onClick={onToggleFilters}
            className={`absolute right-4 sm:hidden p-2 rounded-xl transition-colors ${
              showFilters
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div
        className={`flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-all duration-300 ${
          showFilters
            ? "opacity-100 max-h-40"
            : "opacity-0 max-h-0 overflow-hidden sm:opacity-100 sm:max-h-40"
        }`}
      >
        {/* In Stock Filter */}
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="relative">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => onInStockChange(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-orange-500 transition-colors" />
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-5 transition-transform" />
          </div>
          <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
            In stock only
          </span>
        </label>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-sm">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-4 py-2 bg-white border-2 border-orange-100 rounded-xl text-gray-700 focus:outline-none focus:border-orange-400 transition-colors cursor-pointer"
          >
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>
    </div>
  )
}
