import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
  increment,
} from "firebase/firestore"
import { db, auth } from "../lib/firebase"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"

export const useCheckout = () => {
  const { cart, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [orderResult, setOrderResult] = useState(null)

  const createOrderMutation = useMutation({
    mutationFn: async (orderData) => {
      // ✅ تحقق من المستخدم بأكثر من طريقة
      const userId = user?.id || user?.uid || auth.currentUser?.uid

      if (!userId) throw new Error("User not authenticated")
      if (cart.length === 0) throw new Error("Cart is empty")

      console.log("User ID:", userId) // للتحقق

      // Calculate total
      const subtotal = cartTotal
      const deliveryFee =
        orderData.deliveryOption === "delivery"
          ? subtotal >= 25
            ? 0
            : 3.99
          : 0
      const discount = orderData.discount || 0
      const totalPrice = subtotal + deliveryFee - discount

      // ✅ تأكد من عدم وجود قيم undefined
      const orderDoc = {
        userId: userId,
        totalPrice: totalPrice,
        status: "pending",
        deliveryAddress:
          orderData.deliveryOption === "delivery"
            ? orderData.address || ""
            : "",
        deliveryOption: orderData.deliveryOption || "delivery",
        paymentMethod: orderData.paymentMethod || "cash",
        notes: orderData.notes || "",
        phone: orderData.phone || "",
        name: orderData.name || "",
        createdAt: serverTimestamp(),
      }

      // ✅ إزالة أي قيم undefined
      const cleanOrderDoc = Object.fromEntries(
        Object.entries(orderDoc).filter(([_, value]) => value !== undefined),
      )

      console.log("Order data:", cleanOrderDoc) // للتحقق

      // 1. Create order
      const orderRef = await addDoc(collection(db, "orders"), cleanOrderDoc)

      // 2. Add order items
      for (const item of cart) {
        const itemDoc = {
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.price,
        }

        await addDoc(collection(db, "orders", orderRef.id, "items"), itemDoc)

        // 3. Update stock
        const productRef = doc(db, "products", item.id)
        await updateDoc(productRef, {
          stock: increment(-item.quantity),
        })
      }

      return {
        id: orderRef.id,
        total_price: totalPrice,
      }
    },
    onSuccess: (order) => {
      setOrderResult(order)
      clearCart()
      queryClient.invalidateQueries({ queryKey: ["products"] })
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] })
    },
  })

  return {
    createOrder: createOrderMutation.mutate,
    isLoading: createOrderMutation.isPending,
    error: createOrderMutation.error,
    orderResult,
    isSuccess: createOrderMutation.isSuccess,
    reset: () => {
      createOrderMutation.reset()
      setOrderResult(null)
    },
  }
}
