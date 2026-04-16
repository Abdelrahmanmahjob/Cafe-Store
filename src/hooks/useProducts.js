import { useQuery } from "@tanstack/react-query"
import {
  collection,
  getDocs,
  query,
  orderBy,
  where,
  limit as fbLimit,
} from "firebase/firestore"
import { db } from "../lib/firebase"

// Fetch all products
export const useProducts = (options = {}) => {
  return useQuery({
    queryKey: ["products", options],
    queryFn: async () => {
      let q = query(collection(db, "products"), orderBy("name", "asc"))

      // Filter by category
      if (options.category && options.category !== "all") {
        q = query(
          collection(db, "products"),
          where("category", "==", options.category),
          orderBy("name", "asc"),
        )
      }

      // In stock only
      if (options.inStockOnly) {
        q = query(
          collection(db, "products"),
          where("stock", ">", 0),
          orderBy("stock", "desc"),
        )
      }

      // Limit
      if (options.limit) {
        q = query(q, fbLimit(options.limit))
      }

      const snapshot = await getDocs(q)
      let products = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))

      // Client-side search (Firestore doesn't support LIKE)
      if (options.search) {
        const searchLower = options.search.toLowerCase()
        products = products.filter((p) =>
          p.name.toLowerCase().includes(searchLower),
        )
      }

      return products
    },
  })
}

// Fetch popular products
export const usePopularProducts = (limitCount = 6) => {
  return useQuery({
    queryKey: ["products", "popular", limitCount],
    queryFn: async () => {
      const q = query(
        collection(db, "products"),
        where("stock", ">", 0),
        orderBy("stock", "desc"),
        fbLimit(limitCount),
      )

      const snapshot = await getDocs(q)
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    },
    staleTime: 1000 * 60 * 5,
  })
}

// Fetch categories
export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const snapshot = await getDocs(collection(db, "products"))
      const categories = [
        ...new Set(snapshot.docs.map((doc) => doc.data().category)),
      ]
      return categories.filter(Boolean).sort()
    },
  })
}

// Category info
export const CATEGORY_INFO = {
  "hot-drinks": {
    id: "hot-drinks",
    name: "Hot Drinks",
    nameAr: "مشروبات ساخنة",
    icon: "☕",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
  },
  "cold-drinks": {
    id: "cold-drinks",
    name: "Cold Drinks",
    nameAr: "مشروبات باردة",
    icon: "🧊",
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-50",
  },
  desserts: {
    id: "desserts",
    name: "Pastries",
    nameAr: "مخبوزات",
    icon: "🍰",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
  },
}

export const getCategoryInfo = (categoryId) => {
  return CATEGORY_INFO[categoryId] || CATEGORY_INFO.other
}
