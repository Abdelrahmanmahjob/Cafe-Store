import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"

// ========================================
// API Functions
// ========================================

const fetchOrders = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      profiles:user_id (email),
      order_items (
        id,
        quantity,
        unit_price,
        products (
          id,
          name,
          image_url,
          category,
          price
        )
      )
    `
    )
    .order("created_at", { ascending: false })

  if (error) throw error
  return data || []
}

const updateOrderStatusAPI = async ({ orderId, newStatus }) => {
  const { data, error } = await supabase
    .from("orders")
    .update({ status: newStatus })
    .eq("id", orderId)
    .select()
    .single()

  if (error) throw error
  return data
}

// ========================================
// Custom Hook
// ========================================

export const useOrdersManagement = () => {
  const queryClient = useQueryClient()

  // Local UI state
  const [filter, setFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState(null)

  // ========================================
  // Fetch Orders Query
  // ========================================
  const {
    data: orders = [],
    isLoading: loading,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: fetchOrders,
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchInterval: 1000 * 30, // Auto refetch every 30 seconds
  })

  // ========================================
  // Update Order Status Mutation
  // ========================================
  const updateStatusMutation = useMutation({
    mutationFn: updateOrderStatusAPI,

    // Optimistic Update
    onMutate: async ({ orderId, newStatus }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["admin-orders"] })

      // Snapshot previous value
      const previousOrders = queryClient.getQueryData(["admin-orders"])

      // Optimistically update
      queryClient.setQueryData(["admin-orders"], (old) =>
        old?.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      )

      // Update selected order if open
      if (selectedOrder?.id === orderId) {
        setSelectedOrder((prev) => ({ ...prev, status: newStatus }))
      }

      return { previousOrders }
    },

    // Rollback on error
    onError: (err, variables, context) => {
      queryClient.setQueryData(["admin-orders"], context?.previousOrders)

      // Rollback selected order
      if (selectedOrder?.id === variables.orderId) {
        const originalOrder = context?.previousOrders?.find(
          (o) => o.id === variables.orderId
        )
        if (originalOrder) {
          setSelectedOrder(originalOrder)
        }
      }
    },

    // Refetch after success
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] })
    },
  })

  // ========================================
  // Real-time Subscription (optional with React Query)
  // ========================================
  // React Query already handles refetching, but you can add realtime for instant updates

  // useEffect(() => {
  //   const channel = supabase
  //     .channel("admin-orders-channel")
  //     .on(
  //       "postgres_changes",
  //       { event: "*", schema: "public", table: "orders" },
  //       () => {
  //         queryClient.invalidateQueries({ queryKey: ["admin-orders"] })
  //       }
  //     )
  //     .subscribe()

  //   return () => supabase.removeChannel(channel)
  // }, [queryClient])

  // ========================================
  // Derived State
  // ========================================

  // Filter orders
  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter)

  // Get orders count by status
  const getOrdersCount = (status) => {
    if (status === "all") return orders.length
    return orders.filter((o) => o.status === status).length
  }

  // ========================================
  // Actions
  // ========================================

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await updateStatusMutation.mutateAsync({ orderId, newStatus })
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const clearError = () => {
    // React Query handles errors automatically
    // but we can reset the error state
    queryClient.resetQueries({ queryKey: ["admin-orders"] })
  }

  return {
    // Data
    orders,
    filteredOrders,

    // Loading states
    loading,
    isRefetching,
    isUpdating: updateStatusMutation.isPending,

    // Error
    error: error?.message || updateStatusMutation.error?.message || null,
    clearError,

    // Filters
    filter,
    setFilter,

    // Selected order
    selectedOrder,
    setSelectedOrder,

    // Actions
    fetchOrders: refetch,
    updateOrderStatus,
    getOrdersCount,
  }
}
