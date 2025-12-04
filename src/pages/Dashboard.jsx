import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { SECTIONS } from "../components/dashboard/constants/sections"
import Sidebar from "../components/dashboard/sidebar-components/Sidebar"
import DashboardHome from "../components/dashboard/dashboard-home/DashboardHome"
import Products from "../components/dashboard/ProductsManagement/Products"
import Orders from "../components/dashboard/ordersManagement/Orders"
import Users from "../components/dashboard/usersManagement/Users"
import { Loader2 } from "lucide-react"

export default function Dashboard() {
  const { user, isAdmin, loading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [activeSection, setActiveSection] = useState(SECTIONS.HOME)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <Loader2
            className="animate-spin mx-auto mb-4 text-orange-500"
            size={48}
          />
          <p className="text-gray-600 font-medium">Loading Dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user || !isAdmin) {
    navigate("/", { replace: true })
    return null
  }

  const renderContent = () => {
    switch (activeSection) {
      case SECTIONS.HOME:
        return <DashboardHome onNavigate={setActiveSection} />
      case SECTIONS.PRODUCTS:
        return <Products />
      case SECTIONS.ORDERS:
        return <Orders />
      case SECTIONS.USERS:
        return <Users />
      case SECTIONS.SETTINGS:
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-700">Settings</h2>
            <p className="text-gray-500 mt-2">Coming soon...</p>
          </div>
        )
      default:
        return <DashboardHome onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={(section) => {
          setActiveSection(section)
          setSidebarOpen(false)
        }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="w-full lg:ml-64">
        {/* Mobile menu button */}
        <div className="lg:hidden fixed top-4 right-4 z-10">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 bg-white rounded-lg shadow-lg border border-gray-200"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Page content */}
        <div className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">{renderContent()}</div>
      </main>
    </div>
  )
}
