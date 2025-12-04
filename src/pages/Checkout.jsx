import { useState, useEffect } from "react"
import { useNavigate, Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"
import { useCheckout } from "../hooks/useCheckout"
import CheckoutHeader from "../components/checkout/CheckoutHeader"
import CheckoutForm from "../components/checkout/CheckoutForm"
import CheckoutSummary from "../components/checkout/CheckoutSummary"
import OrderSuccess from "../components/checkout/OrderSuccess"
import { Loader2 } from "lucide-react"
import "../styles/checkout.css"

export default function Checkout() {
  const { user, loading: authLoading } = useAuth()
  const { cart, cartCount } = useCart()
  const navigate = useNavigate()
  const { createOrder, isLoading, error, orderResult, isSuccess } =
    useCheckout()

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    deliveryOption: "delivery",
    address: "",
    paymentMethod: "cash",
    notes: "",
  })

  // Form Errors
  const [errors, setErrors] = useState({})

  // Current Step
  const [currentStep, setCurrentStep] = useState(1)

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth", { state: { from: "/checkout" } })
    }
  }, [user, authLoading, navigate])

  // Redirect if cart is empty
  useEffect(() => {
    if (!authLoading && user && cartCount === 0 && !isSuccess) {
      navigate("/cart")
    }
  }, [cartCount, authLoading, user, navigate, isSuccess])

  // Validate Form
  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!/^[\d\s+()-]{8,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }

    if (formData.deliveryOption === "delivery" && !formData.address.trim()) {
      newErrors.address = "Delivery address is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle Place Order
  const handlePlaceOrder = () => {
    if (!validateForm()) {
      // Scroll to first error
      const firstError = document.querySelector(".border-red-400")
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" })
      }
      return
    }

    setCurrentStep(3)
    createOrder(formData)
  }

  // Loading State
  if (authLoading) {
    return (
      <div className="checkout-page py-8">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2
              className="animate-spin mx-auto mb-4 text-orange-500"
              size={48}
            />
            <p className="text-gray-600">Loading checkout...</p>
          </div>
        </div>
      </div>
    )
  }

  // Not authenticated
  if (!user) {
    return <Navigate to="/auth" state={{ from: "/checkout" }} replace />
  }

  // Order Success
  if (isSuccess && orderResult) {
    return (
      <div className="checkout-page py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <OrderSuccess order={orderResult} formData={formData} />
        </div>
      </div>
    )
  }

  // Empty Cart
  if (cartCount === 0) {
    return <Navigate to="/cart" replace />
  }

  return (
    <div className="checkout-page py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <CheckoutHeader currentStep={currentStep} />

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <CheckoutForm
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              isLoading={isLoading}
            />
          </div>

          {/* Summary Section */}
          <div className="lg:col-span-1">
            <CheckoutSummary
              formData={formData}
              discount={0}
              onPlaceOrder={handlePlaceOrder}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
