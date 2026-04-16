import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  query,
  orderBy,
  getDoc,
} from "firebase/firestore"
import { db } from "../lib/firebase"

// Fetch all orders (admin)
const fetchOrders = async () => {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"))
  const snapshot = await getDocs(q)

  const orders = []

  for (const orderDoc of snapshot.docs) {
    const orderData = { id: orderDoc.id, ...orderDoc.data() }

    // Get user profile
    if (orderData.userId) {
      const profileDoc = await getDoc(doc(db, "profiles", orderData.userId))
      if (profileDoc.exists()) {
        orderData.profiles = { email: profileDoc.data().email }
      }
    }

    // Get order items
    const itemsSnapshot = await getDocs(
      collection(db, "orders", orderDoc.id, "items"),
    )

    const items = []
    for (const itemDoc of itemsSnapshot.docs) {
      const itemData = itemDoc.data()

      // Get product info
      let productData = null
      if (itemData.productId) {
        const productDoc = await getDoc(doc(db, "products", itemData.productId))
        if (productDoc.exists()) {
          productData = { id: productDoc.id, ...productDoc.data() }
        }
      }

      items.push({
        id: itemDoc.id,
        quantity: itemData.quantity,
        unit_price: itemData.unitPrice,
        products: productData,
      })
    }

    orderData.order_items = items

    // Convert timestamps & field names
    if (orderData.createdAt?.toDate) {
      orderData.created_at = orderData.createdAt.toDate().toISOString()
    }
    orderData.total_price = orderData.totalPrice
    orderData.delivery_option = orderData.deliveryOption
    orderData.delivery_address = orderData.deliveryAddress
    orderData.payment_method = orderData.paymentMethod

    orders.push(orderData)
  }

  return orders
}

// Update order status
const updateOrderStatusAPI = async ({ orderId, newStatus }) => {
  const orderRef = doc(db, "orders", orderId)
  await updateDoc(orderRef, { status: newStatus })
}

export const useOrdersManagement = () => {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState(null)

  // Query
  const {
    data: orders = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: fetchOrders,
  })

  // Mutation
  const mutation = useMutation({
    mutationFn: updateOrderStatusAPI,
    onMutate: async ({ orderId, newStatus }) => {
      await queryClient.cancelQueries({ queryKey: ["admin-orders"] })

      const previousOrders = queryClient.getQueryData(["admin-orders"])

      queryClient.setQueryData(["admin-orders"], (old) =>
        old?.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order,
        ),
      )

      if (selectedOrder?.id === orderId) {
        setSelectedOrder((prev) => ({ ...prev, status: newStatus }))
      }

      return { previousOrders }
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(["admin-orders"], context?.previousOrders)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] })
    },
  })

  // Derived state
  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter)

  const getOrdersCount = (status) =>
    status === "all"
      ? orders.length
      : orders.filter((o) => o.status === status).length

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await mutation.mutateAsync({ orderId, newStatus })
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  return {
    orders,
    filteredOrders,
    loading: isLoading,
    error: error?.message || mutation.error?.message,
    filter,
    setFilter,
    selectedOrder,
    setSelectedOrder,
    fetchOrders: refetch,
    updateOrderStatus,
    getOrdersCount,
    isUpdating: mutation.isPending,
  }
}
