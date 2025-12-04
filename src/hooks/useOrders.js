import { useQuery } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"
import { useAuth } from "../context/AuthContext"

// جلب طلبات المستخدم
export const useUserOrders = (options = {}) => {
  const { user } = useAuth()

  return useQuery({
    queryKey: ["orders", "user", user?.id, options],
    queryFn: async () => {
      if (!user) return []

      let query = supabase
        .from("orders")
        .select(
          `
          *,
          order_items (
            id,
            quantity,
            unit_price,
            products (
              id,
              name,
              image_url,
              category
            )
          )
        `
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      // فلترة حسب الحالة
      if (options.status && options.status !== "all") {
        query = query.eq("status", options.status)
      }

      // تحديد عدد النتائج
      if (options.limit) {
        query = query.limit(options.limit)
      }

      const { data, error } = await query

      if (error) throw error
      return data || []
    },
    enabled: !!user,
  })
}

// جلب طلب واحد مع التفاصيل
export const useOrderDetails = (orderId) => {
  const { user } = useAuth()

  return useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      if (!user || !orderId) return null

      const { data, error } = await supabase
        .from("orders")
        .select(
          `
          *,
          order_items (
            id,
            quantity,
            unit_price,
            products (
              id,
              name,
              description,
              image_url,
              category,
              price
            )
          )
        `
        )
        .eq("id", orderId)
        .eq("user_id", user.id)
        .single()

      if (error) throw error
      return data
    },
    enabled: !!user && !!orderId,
  })
}

// معلومات حالات الطلب
export const ORDER_STATUSES = {
  pending: {
    id: "pending",
    label: "Pending",
    labelAr: "قيد الانتظار",
    color: "yellow",
    bgColor: "bg-yellow-100",
    textColor: "text-yellow-700",
    borderColor: "border-yellow-200",
    icon: "⏳",
    description: "Your order is being prepared",
  },
  shipped: {
    id: "shipped",
    label: "On the Way",
    labelAr: "في الطريق",
    color: "blue",
    bgColor: "bg-blue-100",
    textColor: "text-blue-700",
    borderColor: "border-blue-200",
    icon: "🚚",
    description: "Your order is on its way",
  },
  delivered: {
    id: "delivered",
    label: "Delivered",
    labelAr: "تم التوصيل",
    color: "green",
    bgColor: "bg-green-100",
    textColor: "text-green-700",
    borderColor: "border-green-200",
    icon: "✅",
    description: "Order has been delivered",
  },
  cancelled: {
    id: "cancelled",
    label: "Cancelled",
    labelAr: "ملغي",
    color: "red",
    bgColor: "bg-red-100",
    textColor: "text-red-700",
    borderColor: "border-red-200",
    icon: "❌",
    description: "Order was cancelled",
  },
}

export const getStatusInfo = (status) => {
  return ORDER_STATUSES[status] || ORDER_STATUSES.pending
}
