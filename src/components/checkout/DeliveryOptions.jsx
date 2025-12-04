import { Truck, Store, Clock } from "lucide-react"

export default function DeliveryOptions({ value, onChange, disabled }) {
  const options = [
    {
      id: "delivery",
      label: "Home Delivery",
      labelAr: "توصيل للمنزل",
      description: "30-45 minutes",
      icon: Truck,
      price: "Free over $25",
    },
    {
      id: "pickup",
      label: "Store Pickup",
      labelAr: "استلام من المتجر",
      description: "Ready in 15 min",
      icon: Store,
      price: "Free",
    },
  ]

  return (
    <div className="space-y-3">
      <label className="checkout-label">
        Delivery Option <span className="required">*</span>
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        {options.map((option) => {
          const Icon = option.icon
          const isSelected = value === option.id

          return (
            <label
              key={option.id}
              className={`option-card flex-col sm:flex-row gap-y-3 ${
                isSelected ? "selected" : ""
              } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <input
                type="radio"
                name="deliveryOption"
                value={option.id}
                checked={isSelected}
                onChange={() => onChange(option.id)}
                disabled={disabled}
              />
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center sm:mr-4 ${
                  isSelected
                    ? "bg-orange-500 text-white"
                    : "bg-orange-100 text-orange-600"
                }`}
              >
                <Icon size={24} />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="font-semibold text-gray-900">
                  {option.label}
                </div>
                <div className="text-sm text-gray-500">{option.labelAr}</div>
                <div className="flex items-center gap-2 mt-1">
                  <Clock size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">
                    {option.description}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`text-sm font-semibold ${
                    isSelected ? "text-orange-600" : "text-gray-500"
                  }`}
                >
                  {option.price}
                </span>
              </div>
            </label>
          )
        })}
      </div>
    </div>
  )
}
