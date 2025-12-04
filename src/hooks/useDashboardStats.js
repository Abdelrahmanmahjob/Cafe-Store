import { useQuery } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"

const fetchDashboardStats = async () => {
  // Fetch products count
  const { count: productsCount, error: productsError } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })

  if (productsError) throw productsError

  // Fetch low stock products count
  const { count: lowStockCount } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .lt("stock", 10)

  // Fetch orders count
  const { count: ordersCount } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })

  // Fetch pending orders count
  const { count: pendingCount } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending")

  // Fetch total revenue
  const { data: revenueData } = await supabase
    .from("orders")
    .select("total_price")
    .eq("status", "delivered")

  const totalRevenue =
    revenueData?.reduce((sum, order) => sum + (order.total_price || 0), 0) || 0

  // Fetch users count
  const { count: usersCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })

  return {
    totalProducts: productsCount || 0,
    totalOrders: ordersCount || 0,
    totalUsers: usersCount || 0,
    totalRevenue,
    pendingOrders: pendingCount || 0,
    lowStockProducts: lowStockCount || 0,
  }
}

const fetchRecentOrders = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      profiles:user_id (email)
    `
    )
    .order("created_at", { ascending: false })
    .limit(5)

  if (error) throw error
  return data || []
}

export const useDashboardStats = () => {
  const statsQuery = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchInterval: 1000 * 60, // Auto refetch every minute
  })

  const ordersQuery = useQuery({
    queryKey: ["dashboard-recent-orders"],
    queryFn: fetchRecentOrders,
    staleTime: 1000 * 60 * 2,
  })

  return {
    stats: statsQuery.data || {
      totalProducts: 0,
      totalOrders: 0,
      totalUsers: 0,
      totalRevenue: 0,
      pendingOrders: 0,
      lowStockProducts: 0,
    },
    recentOrders: ordersQuery.data || [],
    loading: statsQuery.isLoading || ordersQuery.isLoading,
    error: statsQuery.error?.message || ordersQuery.error?.message,
    refetch: () => {
      statsQuery.refetch()
      ordersQuery.refetch()
    },
  }
}
