import { Check, Clock, Truck, Package, XCircle } from "lucide-react"

export default function OrderTimeline({ status, createdAt }) {
  const steps = [
    {
      id: "pending",
      label: "Order Placed",
      labelAr: "تم الطلب",
      icon: Package,
      time: createdAt,
    },
    {
      id: "confirmed",
      label: "Confirmed",
      labelAr: "تم التأكيد",
      icon: Check,
    },
    {
      id: "shipped",
      label: "On the Way",
      labelAr: "في الطريق",
      icon: Truck,
    },
    {
      id: "delivered",
      label: "Delivered",
      labelAr: "تم التوصيل",
      icon: Check,
    },
  ]

  // Determine step status based on order status
  const getStepStatus = (stepId) => {
    const statusOrder = ["pending", "confirmed", "shipped", "delivered"]
    const currentIndex = statusOrder.indexOf(
      status === "pending"
        ? "pending"
        : status === "shipped"
        ? "shipped"
        : status
    )
    const stepIndex = statusOrder.indexOf(stepId)

    if (status === "cancelled") return "cancelled"
    if (stepIndex < currentIndex) return "completed"
    if (stepIndex === currentIndex) return "current"
    return "pending"
  }

  // If cancelled, show different timeline
  if (status === "cancelled") {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle size={32} className="text-red-500" />
          </div>
          <p className="text-red-600 font-semibold">Order Cancelled</p>
          <p className="text-sm text-gray-500">This order has been cancelled</p>
        </div>
      </div>
    )
  }

  return (
    <div className="py-6">
      <div className="sm:flex grid grid-cols-2 gap-3 items-center justify-between">
        {steps.map((step, index) => {
          const stepStatus = getStepStatus(step.id)
          const Icon = step.icon

          return (
            <div key={step.id} className="flex-1 relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={`absolute hidden sm:block top-5 left-1/2 w-full h-1 ${
                    stepStatus === "completed"
                      ? "bg-green-500"
                      : stepStatus === "current"
                      ? "bg-linear-to-r from-green-500 to-gray-200"
                      : "bg-gray-200"
                  }`}
                />
              )}

              {/* Step */}
              <div className="relative flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-md transition-all duration-300 ${
                    stepStatus === "completed"
                      ? "bg-green-500 text-white"
                      : stepStatus === "current"
                      ? "bg-orange-500 text-white ring-4 ring-orange-200"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {stepStatus === "completed" ? (
                    <Check size={20} />
                  ) : (
                    <Icon size={20} />
                  )}
                </div>
                <p
                  className={`mt-2 text-xs font-medium text-center ${
                    stepStatus === "pending" ? "text-gray-400" : "text-gray-700"
                  }`}
                >
                  {step.label}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
