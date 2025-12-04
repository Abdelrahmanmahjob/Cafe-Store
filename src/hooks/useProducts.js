import { useQuery } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"

// جلب جميع المنتجات
export const useProducts = (options = {}) => {
  return useQuery({
    queryKey: ["products", options],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*")
        .order("category", { ascending: true })
        .order("name", { ascending: true })

      // فلترة حسب الصنف
      if (options.category && options.category !== "all") {
        query = query.eq("category", options.category)
      }

      // البحث
      if (options.search) {
        query = query.ilike("name", `%${options.search}%`)
      }

      // فقط المنتجات المتوفرة
      if (options.inStockOnly) {
        query = query.gt("stock", 0)
      }

      // تحديد عدد النتائج
      if (options.limit) {
        query = query.limit(options.limit)
      }

      const { data, error } = await query

      if (error) throw error
      return data || []
    },
    ...options.queryOptions,
  })
}

// جلب المنتجات الشائعة (Popular Products)
export const usePopularProducts = (limit = 6) => {
  return useQuery({
    queryKey: ["products", "popular", limit],
    queryFn: async () => {
      // يمكنك تغيير الترتيب حسب المبيعات أو التقييم لاحقاً
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .gt("stock", 0) // فقط المتوفر
        .order("created_at", { ascending: false }) // الأحدث أولاً
        .limit(limit)

      if (error) throw error
      return data || []
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// جلب الأصناف
export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("category")
        .order("category")

      if (error) throw error

      // استخراج الأصناف الفريدة
      const uniqueCategories = [...new Set(data.map((item) => item.category))]
      return uniqueCategories
    },
  })
}

// جلب منتج واحد
export const useProduct = (productId) => {
  return useQuery({
    queryKey: ["product", productId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .single()

      if (error) throw error
      return data
    },
    enabled: !!productId,
  })
}

// معلومات الأصناف
export const CATEGORY_INFO = {
  "hot-drinks": {
    id: "hot-drinks",
    name: "Hot Drinks",
    nameAr: "مشروبات ساخنة",
    imageUrl: "/imgs/cate-1.png",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
  },
  "cold-drinks": {
    id: "cold-drinks",
    name: "Cold Drinks",
    nameAr: "مشروبات باردة",
    imageUrl: "/imgs/cate-2.png",
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-50",
  },
  desserts: {
    id: "desserts",
    name: "Pastries",
    nameAr: "مخبوزات",
    imageUrl: "/imgs/cate-3.png",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
  },
}

export const getCategoryInfo = (categoryId) => {
  return CATEGORY_INFO[categoryId] || CATEGORY_INFO.other
}
