import { createContext, useContext, useState, useEffect } from "react"

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    // استرجاع السلة من localStorage
    const savedCart = localStorage.getItem("coffee-cart")
    return savedCart ? JSON.parse(savedCart) : []
  })

  const [isCartOpen, setIsCartOpen] = useState(false)

  // حفظ السلة في localStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem("coffee-cart", JSON.stringify(cart))
  }, [cart])

  // إضافة منتج للسلة
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)

      if (existingItem) {
        // تحديث الكمية إذا كان المنتج موجود
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      // إضافة منتج جديد
      return [...prevCart, { ...product, quantity }]
    })
  }

  // إزالة منتج من السلة
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  // تحديث كمية منتج
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  // تفريغ السلة
  const clearCart = () => {
    setCart([])
  }

  // حساب عدد العناصر
  const cartCount = cart.length

  // حساب الإجمالي
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // التحقق من وجود منتج في السلة
  const isInCart = (productId) => {
    return cart.some((item) => item.id === productId)
  }

  // الحصول على كمية منتج في السلة
  const getItemQuantity = (productId) => {
    const item = cart.find((item) => item.id === productId)
    return item ? item.quantity : 0
  }

  const value = {
    cart,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
