import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"

export const useCheckout = () => {
  const { cart, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [orderResult, setOrderResult] = useState(null)

  const createOrderMutation = useMutation({
    mutationFn: async (orderData) => {
      if (!user) throw new Error("User not authenticated")
      if (cart.length === 0) throw new Error("Cart is empty")

      // 1. حساب الإجمالي
      const subtotal = cartTotal
      const deliveryFee =
        orderData.deliveryOption === "delivery"
          ? subtotal >= 25
            ? 0
            : 3.99
          : 0
      const discount = orderData.discount || 0
      const totalPrice = subtotal + deliveryFee - discount

      // 2. إنشاء الطلب
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          total_price: totalPrice,
          status: "pending",
          delivery_address:
            orderData.deliveryOption === "delivery" ? orderData.address : null,
          delivery_option: orderData.deliveryOption,
          payment_method: orderData.paymentMethod,
          notes: orderData.notes || null,
          phone: orderData.phone,
          name: orderData.name,
        })
        .select()
        .single()

      if (orderError) throw orderError

      // 3. إضافة عناصر الطلب
      const orderItems = cart.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price,
      }))

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems)

      if (itemsError) throw itemsError

      // 4. تحديث المخزون
      for (const item of cart) {
        const { error: stockError } = await supabase
          .from("products")
          .update({ stock: item.stock - item.quantity })
          .eq("id", item.id)

        if (stockError) {
          console.error("Error updating stock:", stockError)
        }
      }

      return order
    },
    onSuccess: (order) => {
      setOrderResult(order)
      clearCart()
      // إعادة جلب المنتجات لتحديث المخزون
      queryClient.invalidateQueries(["products"])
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
