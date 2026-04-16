import { useQuery } from "@tanstack/react-query"
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  doc,
  getDoc,
} from "firebase/firestore"
import { db } from "../lib/firebase"

const fetchDashboardStats = async () => {
  // Products count
  const productsSnapshot = await getDocs(collection(db, "products"))
  const totalProducts = productsSnapshot.size

  // Low stock
  const lowStockQuery = query(
    collection(db, "products"),
    where("stock", "<", 10),
  )
  const lowStockSnapshot = await getDocs(lowStockQuery)
  const lowStockProducts = lowStockSnapshot.size

  // Orders count
  const ordersSnapshot = await getDocs(collection(db, "orders"))
  const totalOrders = ordersSnapshot.size

  // Pending orders
  const pendingQuery = query(
    collection(db, "orders"),
    where("status", "==", "pending"),
  )
  const pendingSnapshot = await getDocs(pendingQuery)
  const pendingOrders = pendingSnapshot.size

  // Revenue (delivered orders)
  const deliveredQuery = query(
    collection(db, "orders"),
    where("status", "==", "delivered"),
  )
  const deliveredSnapshot = await getDocs(deliveredQuery)
  const totalRevenue = deliveredSnapshot.docs.reduce(
    (sum, doc) => sum + (doc.data().totalPrice || 0),
    0,
  )

  // Users count
  const usersSnapshot = await getDocs(collection(db, "profiles"))
  const totalUsers = usersSnapshot.size

  return {
    totalProducts,
    totalOrders,
    totalUsers,
    totalRevenue,
    pendingOrders,
    lowStockProducts,
  }
}

const fetchRecentOrders = async () => {
  const q = query(
    collection(db, "orders"),
    orderBy("createdAt", "desc"),
    limit(5),
  )

  const snapshot = await getDocs(q)
  const orders = []

  for (const orderDoc of snapshot.docs) {
    const orderData = { id: orderDoc.id, ...orderDoc.data() }

    // Get user email
    if (orderData.userId) {
      const profileDoc = await getDoc(doc(db, "profiles", orderData.userId))
      if (profileDoc.exists()) {
        orderData.profiles = { email: profileDoc.data().email }
      }
    }

    // Convert timestamp
    if (orderData.createdAt?.toDate) {
      orderData.created_at = orderData.createdAt.toDate().toISOString()
    }

    // Map field names for compatibility
    orderData.total_price = orderData.totalPrice

    orders.push(orderData)
  }

  return orders
}

export const useDashboardStats = () => {
  const statsQuery = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
    staleTime: 1000 * 60 * 2,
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
