import { useQuery } from "@tanstack/react-query"
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  doc,
  getDoc,
} from "firebase/firestore"
import { db } from "../lib/firebase"
import { useAuth } from "../context/AuthContext"

// Fetch user orders
export const useUserOrders = (options = {}) => {
  const { user } = useAuth()

  return useQuery({
    queryKey: ["orders", "user", user?.uid, options],
    queryFn: async () => {
      if (!user) return []

      let q = query(
        collection(db, "orders"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc"),
      )

      if (options.status && options.status !== "all") {
        q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid),
          where("status", "==", options.status),
          orderBy("createdAt", "desc"),
        )
      }

      const snapshot = await getDocs(q)
      const orders = []

      for (const orderDoc of snapshot.docs) {
        const orderData = { id: orderDoc.id, ...orderDoc.data() }

        // Fetch order items
        const itemsSnapshot = await getDocs(
          collection(db, "orders", orderDoc.id, "items"),
        )

        const items = []
        for (const itemDoc of itemsSnapshot.docs) {
          const itemData = itemDoc.data()

          // Fetch product info
          let productData = null
          if (itemData.productId) {
            const productDoc = await getDoc(
              doc(db, "products", itemData.productId),
            )
            if (productDoc.exists()) {
              productData = { id: productDoc.id, ...productDoc.data() }
            }
          }

          items.push({
            id: itemDoc.id,
            ...itemData,
            products: productData,
          })
        }

        orderData.order_items = items

        // Convert Firestore timestamp
        if (orderData.createdAt?.toDate) {
          orderData.created_at = orderData.createdAt.toDate().toISOString()
        }

        orders.push(orderData)
      }

      return orders
    },
    enabled: !!user,
  })
}

// Order statuses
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
