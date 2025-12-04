import { CreditCard, Banknote, Smartphone, Wallet } from "lucide-react"

export default function PaymentMethods({ value, onChange, disabled }) {
  const methods = [
    {
      id: "cash",
      label: "Cash on Delivery",
      labelAr: "الدفع عند الاستلام",
      icon: Banknote,
      description: "Pay when you receive",
    },
    {
      id: "card",
      label: "Credit/Debit Card",
      labelAr: "بطاقة ائتمان",
      icon: CreditCard,
      description: "Visa, Mastercard",
      disabled: true, // سيتم تفعيله لاحقاً
    },
    {
      id: "mobile",
      label: "Mobile Payment",
      labelAr: "دفع إلكتروني",
      icon: Smartphone,
      description: "Apple Pay, Google Pay",
      disabled: true,
    },
    {
      id: "wallet",
      label: "Digital Wallet",
      labelAr: "محفظة رقمية",
      icon: Wallet,
      description: "PayPal, etc.",
      disabled: true,
    },
  ]

  return (
    <div className="space-y-3">
      <label className="checkout-label">
        Payment Method <span className="required">*</span>
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        {methods.map((method) => {
          const Icon = method.icon
          const isSelected = value === method.id
          const isDisabled = disabled || method.disabled

          return (
            <label
              key={method.id}
              className={`option-card ${isSelected ? "selected" : ""} ${
                isDisabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={isSelected}
                onChange={() => !isDisabled && onChange(method.id)}
                disabled={isDisabled}
              />
              <div
                className={`payment-icon ${
                  isSelected ? "bg-orange-500! text-white" : "text-gray-600"
                }`}
              >
                <Icon size={20} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900 flex items-center gap-2">
                  {method.label}
                  {method.disabled && (
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">
                      Soon
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">
                  {method.description}
                </div>
              </div>
              {isSelected && (
                <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}
