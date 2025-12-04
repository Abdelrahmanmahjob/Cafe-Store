import { useState } from "react"
import DeliveryOptions from "./DeliveryOptions"
import PaymentMethods from "./PaymentMethods"
import { User, Phone, MapPin, Home, FileText, AlertCircle } from "lucide-react"

export default function CheckoutForm({
  formData,
  setFormData,
  errors,
  isLoading,
}) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <div className="checkout-form py-6 px-2.5 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <User size={22} className="text-orange-500" />
          Contact Information
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="checkout-label">
              Full Name <span className="required">*</span>
            </label>
            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="John Doe"
                className={`checkout-input inline-block pl-16 ${
                  errors.name ? "border-red-400!" : ""
                }`}
                disabled={isLoading}
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="checkout-label">
              Phone Number <span className="required">*</span>
            </label>
            <div className="relative">
              <Phone
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+1 (234) 567-890"
                className={`checkout-input pl-11 ${
                  errors.phone ? "border-red-400!" : ""
                }`}
                disabled={isLoading}
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.phone}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Delivery Options */}
      <div className="checkout-form py-6 px-2.5  sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <MapPin size={22} className="text-orange-500" />
          Delivery Options
        </h2>

        <DeliveryOptions
          value={formData.deliveryOption}
          onChange={(value) => handleChange("deliveryOption", value)}
          disabled={isLoading}
        />

        {/* Address (only for delivery) */}
        {formData.deliveryOption === "delivery" && (
          <div className="mt-6 space-y-4 animate-fade-in">
            <div>
              <label className="checkout-label">
                Delivery Address <span className="required">*</span>
              </label>
              <div className="relative">
                <Home
                  size={18}
                  className="absolute left-4 top-4 text-gray-400"
                />
                <textarea
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="Enter your full address..."
                  rows={3}
                  className={`checkout-input pl-11 resize-none ${
                    errors.address ? "border-red-400!" : ""
                  }`}
                  disabled={isLoading}
                />
              </div>
              {errors.address && (
                <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.address}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Payment Methods */}
      <div className="checkout-form py-6 px-2.5  sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="text-2xl">💳</span>
          Payment Method
        </h2>

        <PaymentMethods
          value={formData.paymentMethod}
          onChange={(value) => handleChange("paymentMethod", value)}
          disabled={isLoading}
        />
      </div>

      {/* Order Notes */}
      <div className="checkout-form py-6 px-2.5 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <FileText size={22} className="text-orange-500" />
          Order Notes
          <span className="text-sm font-normal text-gray-400">(Optional)</span>
        </h2>

        <textarea
          value={formData.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          placeholder="Any special instructions for your order..."
          rows={3}
          className="w-full py-3.5 px-3.5 rounded-2xl border-2 border-[#fde7cb] bg-[#fffefa] text-[#4a3728] duration-300 resize-none"
          disabled={isLoading}
        />
      </div>
    </div>
  )
}
