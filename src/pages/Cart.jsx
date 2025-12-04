import { useCart } from "../context/CartContext"
import CartHeader from "../components/cart/CartHeader"
import CartItem from "../components/cart/CartItem"
import CartSummary from "../components/cart/CartSummary"
import CartEmpty from "../components/cart/CartEmpty"
import { Coffee, Sparkles } from "lucide-react"
import "../styles/cart.css"

export default function Cart() {
  const { cart, cartCount } = useCart()

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="cart-page py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CartHeader />
          <CartEmpty />
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <CartHeader />

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="receipt-container rounded-3xl overflow-hidden">
              {/* Receipt header */}
              <div className="rounded-tl-2xl rounded-tr-2xl bg-linear-to-r from-orange-500 to-amber-500 p-6 text-white text-center">
                <div className="flex bg-amber-50 w-15 h-15 p-2 mx-auto rounded-full items-center justify-center gap-2 mb-2">
                  <img src="/imgs/Logo.svg" alt="" />
                </div>
                {/* <span>Cafe Street</span> */}
                <p className="text-orange-100 text-sm">Your Order</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Sparkles size={14} />
                  <span className="text-sm">Thank you for choosing us!</span>
                  <Sparkles size={14} />
                </div>
              </div>

              {/* Items list */}
              <div className="divide-y divide-dashed divide-orange-100">
                {cart.map((item, index) => (
                  <CartItem key={item.id} item={item} index={index} />
                ))}
              </div>

              {/* Receipt footer */}
              <div className="p-6 bg-orange-50/50 border-t-2 border-dashed border-orange-200">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Items in cart: {cartCount}</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>

                {/* Decorative barcode */}
                <div className="mt-4 flex justify-center">
                  <div className="flex gap-0.5">
                    {[...Array(30)].map((_, i) => (
                      <div
                        key={i}
                        className="bg-gray-800"
                        style={{
                          width: Math.random() > 0.5 ? "2px" : "1px",
                          height: "30px",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-center text-xs text-gray-400 mt-2">
                  #ORDER{Date.now().toString().slice(-8)}
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  )
}
