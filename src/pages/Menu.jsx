import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { useProducts, useCategories } from "../hooks/useProducts"
import MenuContent from "../components/menu/MenuContent"
import MenuBook from "../components/menu/MenuBook"
import CategoryTabs from "../components/menu/CategoryTabs"
import MenuSearch from "../components/menu/MenuSearch"
import MenuSkeleton from "../components/menu/MenuSkeleton"
import { AlertCircle, RefreshCw } from "lucide-react"
import "../styles/menu.css"

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()

  // State from URL params
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "all",
  )
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  )
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "name")
  const [inStockOnly, setInStockOnly] = useState(
    searchParams.get("inStock") === "true",
  )
  const [showFilters, setShowFilters] = useState(false)

  // Fetch data
  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
    refetch: refetchProducts,
  } = useProducts({
    category: activeCategory !== "all" ? activeCategory : undefined,
    search: searchQuery || undefined,
    inStockOnly,
  })

  const { data: categories, isLoading: categoriesLoading } = useCategories()

  // Update URL params
  useEffect(() => {
    const params = new URLSearchParams()
    if (activeCategory !== "all") params.set("category", activeCategory)
    if (searchQuery) params.set("search", searchQuery)
    if (sortBy !== "name") params.set("sort", sortBy)
    if (inStockOnly) params.set("inStock", "true")

    setSearchParams(params, { replace: true })
  }, [activeCategory, searchQuery, sortBy, inStockOnly, setSearchParams])

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // Handlers
  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setSearchQuery("") // Clear search when changing category
  }

  const handleSearchChange = (query) => {
    setSearchQuery(query)
    if (query) {
      setActiveCategory("all") // Search across all categories
    }
  }

  // Loading state
  if (productsLoading || categoriesLoading) {
    return (
      <div className="menu-page min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MenuContent>
            <MenuSkeleton />
          </MenuContent>
        </div>
      </div>
    )
  }

  // Error state
  if (productsError) {
    console.error("Error fetching products:", productsError)
    return (
      <div className="menu-page min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MenuContent>
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
                <AlertCircle size={40} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Oops! Something went wrong
              </h3>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">
                We couldn't load the menu. Please try again.
              </p>
              <button
                onClick={() => refetchProducts()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
              >
                <RefreshCw size={18} />
                Try Again
              </button>
            </div>
          </MenuContent>
        </div>
      </div>
    )
  }

  return (
    <div className="menu-page min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MenuContent>
          {/* Category Tabs */}
          <CategoryTabs
            categories={categories || []}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />

          {/* Search & Filters */}
          <MenuSearch
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            inStockOnly={inStockOnly}
            onInStockChange={setInStockOnly}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Results count */}
          {searchQuery && products && (
            <div className="mb-6 text-sm text-gray-500">
              Found{" "}
              <span className="font-semibold text-gray-900">
                {products.length}
              </span>{" "}
              results for "
              <span className="font-semibold text-orange-600">
                {searchQuery}
              </span>
              "
            </div>
          )}

          {/* Menu Content */}
          <MenuBook
            products={products}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
          />
        </MenuContent>
      </div>
    </div>
  )
}
