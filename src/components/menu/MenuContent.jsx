import { Coffee, Sparkles } from "lucide-react"

export default function MenuPage({ children }) {
  return (
    <div className="relative">
      {/* Decorative header */}
      <div className="text-center mb-10 pt-6">
        {/* Logo/Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg shadow-orange-500/30 mb-6">
          <img src="/imgs/Logo.svg" alt="" />
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
          Our Menu
        </h1>
        <div className="flex items-center justify-center gap-2 text-gray-500">
          <Sparkles size={16} className="text-orange-500" />
          <p className="text-lg">Freshly prepared with love</p>
          <Sparkles size={16} className="text-orange-500" />
        </div>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="w-16 h-0.5 bg-linear-to-r from-transparent to-orange-300" />
          <div className="w-3 h-3 bg-orange-400 rounded-full" />
          <div className="w-24 h-0.5 bg-orange-400" />
          <div className="w-3 h-3 bg-orange-400 rounded-full" />
          <div className="w-16 h-0.5 bg-linear-to-l from-transparent to-orange-300" />
        </div>
      </div>

      {/* Content */}
      {children}

      {/* Bottom decorative element */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-orange-50 rounded-full border-2 border-orange-100">
          <Coffee size={20} className="text-orange-500" />
          <span className="text-sm text-gray-600">
            Prices may vary. Ask about our daily specials!
          </span>
        </div>
      </div>
    </div>
  )
}
