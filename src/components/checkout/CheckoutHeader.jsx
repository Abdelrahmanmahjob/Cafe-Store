import { Link } from "react-router-dom"
import { ArrowLeft, ShieldCheck, Lock } from "lucide-react"

export default function CheckoutHeader({ currentStep = 1 }) {
  const steps = [
    { number: 1, label: "Details" },
    { number: 2, label: "Payment" },
    { number: 3, label: "Confirm" },
  ]

  return (
    <div className="mb-8">
      {/* Back Link */}
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors mb-6"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back to Cart</span>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <div className="p-2 bg-linear-to-br from-orange-500 to-amber-500 rounded-xl text-white">
              <ShieldCheck size={28} />
            </div>
            Secure Checkout
          </h1>
          <p className="text-gray-500 mt-1 flex items-center gap-2">
            <Lock size={14} />
            Your information is protected
          </p>
        </div>

        {/* Step Indicator */}
        <div className="step-indicator">
          {steps.map((step, index) => (
            <div key={step.number} className="step">
              <div
                className={`step-number ${
                  currentStep > step.number
                    ? "completed"
                    : currentStep === step.number
                    ? "active"
                    : "pending"
                }`}
              >
                {currentStep > step.number ? "✓" : step.number}
              </div>
              <span
                className={`text-sm font-medium hidden sm:inline ${
                  currentStep >= step.number ? "text-gray-900" : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
              {index < steps.length - 1 && (
                <div
                  className={`step-line ${
                    currentStep > step.number ? "completed" : ""
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
