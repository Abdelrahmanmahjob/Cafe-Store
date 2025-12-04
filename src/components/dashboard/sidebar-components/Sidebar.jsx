import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../../context/AuthContext"
import { SECTIONS } from "../constants/sections"
import SidebarMenuItem from "./SidebarMenuItem"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  X,
  Loader2,
  Home,
} from "lucide-react"

const menuItems = [
  {
    id: SECTIONS.HOME,
    label: "Dashboard",
    labelAr: "الرئيسية",
    icon: LayoutDashboard,
  },
  {
    id: SECTIONS.PRODUCTS,
    label: "Products",
    labelAr: "المنتجات",
    icon: Package,
  },
  {
    id: SECTIONS.ORDERS,
    label: "Orders",
    labelAr: "الطلبات",
    icon: ShoppingCart,
  },
  {
    id: SECTIONS.USERS,
    label: "Users",
    labelAr: "المستخدمين",
    icon: Users,
  },
]

export default function Sidebar({
  activeSection,
  onSectionChange,
  isOpen,
  onClose,
}) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    try {
      await signOut()
      navigate("/auth", { replace: true })
    } catch (error) {
      console.error("Sign out error:", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  const handleGoHome = () => {
    navigate("/")
  }

  return (
    <aside
      className={`
        fixed top-0 left-0 h-full w-64 bg-gray-800 text-white z-30
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        flex flex-col
      `}
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 p-1 bg-white rounded-xl flex items-center justify-center">
            <img src="/imgs/Logo.svg" alt="Logo" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-orange-400">Admin Panel</h1>
            <p className="text-xs text-gray-400">لوحة التحكم</p>
          </div>
        </div>

        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className="lg:hidden p-1 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 flex-1 overflow-y-auto custom-scrollbar">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <SidebarMenuItem
              key={item.id}
              item={item}
              isActive={activeSection === item.id}
              onClick={() => onSectionChange(item.id)}
            />
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 space-y-3">
        {/* User info */}
        <div className="bg-gray-700/50 rounded-xl p-3">
          <p className="text-xs text-gray-400 mb-1">Logged in as:</p>
          <p className="text-sm font-medium text-white truncate">
            {user?.email}
          </p>
          <span className="inline-block mt-1 px-2 py-0.5 bg-orange-500/20 text-orange-400 rounded-full text-xs">
            Admin
          </span>
        </div>

        {/* Go to website button */}
        <button
          onClick={handleGoHome}
          className="w-full flex items-center justify-center gap-2 cursor-pointer px-4 py-2.5 
                     bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white
                     rounded-xl transition-colors"
        >
          <Home size={18} />
          <span>Go to Website</span>
        </button>

        {/* Sign out button */}
        <button
          onClick={handleSignOut}
          disabled={isLoggingOut}
          className="w-full flex items-center justify-center gap-2 cursor-pointer px-4 py-2.5 
                     bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300
                     rounded-xl transition-colors disabled:opacity-50"
        >
          {isLoggingOut ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <LogOut size={18} />
          )}
          <span>{isLoggingOut ? "Logging out..." : "Log Out"}</span>
        </button>
      </div>
    </aside>
  )
}
