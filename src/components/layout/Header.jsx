import { useState, useEffect } from "react"
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { useCart } from "../../context/CartContext"
import {
  Coffee,
  Menu,
  X,
  Home,
  ShoppingBag,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  LogIn,
  User,
  ShoppingCart,
  ChevronDown,
} from "lucide-react"

export default function Header() {
  const { user, isAdmin, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { cartCount } = useCart()

  // حالة السكرول
  const [isScrolled, setIsScrolled] = useState(false)
  // حالة القائمة للموبايل
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  // حالة قائمة المستخدم
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  // حالة تسجيل الخروج
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  // مراقبة السكرول
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // إغلاق القوائم عند تغيير الصفحة
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsUserMenuOpen(false)
  }, [location.pathname])

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isUserMenuOpen && !e.target.closest(".user-menu-container")) {
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener("click", handleClickOutside)
    return () => document.removeEventListener("click", handleClickOutside)
  }, [isUserMenuOpen])

  // تسجيل الخروج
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

  // روابط التنقل
  const navLinks = [
    { to: "/", label: "Home", labelAr: "الرئيسية", icon: Home },
    { to: "/menu", label: "Menu", labelAr: "القائمة", icon: ShoppingBag },
    ...(user
      ? [
          {
            to: "/my-orders",
            label: "My Orders",
            labelAr: "طلباتي",
            icon: ClipboardList,
          },
        ]
      : []),
  ]

  // ستايل الرابط النشط
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
      isActive
        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
        : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
    }`

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-lg shadow-lg shadow-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
              <img src="/imgs/Logo.svg" alt="" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={navLinkClass}>
                  <link.icon size={18} />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Cart Icon */}
              {user && (
                <Link
                  to="/cart"
                  className={`relative p-2 sm:p-3 rounded-xl transition-all duration-300 ${
                    isScrolled
                      ? "bg-orange-50 text-orange-600 hover:bg-orange-100"
                      : "bg-white/90 text-gray-700 hover:bg-white shadow-md"
                  }`}
                >
                  <ShoppingCart size={20} />
                  {/* Badge - سيتم ربطه لاحقاً مع CartContext */}
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </Link>
              )}

              {/* Admin Dashboard Button */}
              {isAdmin && (
                <Link
                  to="/dashboard"
                  className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    isScrolled
                      ? "bg-linear-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/30"
                      : "bg-white/90 text-purple-600 hover:bg-white shadow-md"
                  }`}
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </Link>
              )}

              {/* User Menu / Auth Buttons */}
              {user ? (
                <div className="relative user-menu-container">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                      isScrolled
                        ? "bg-gray-100 hover:bg-gray-200"
                        : "bg-white/90 hover:bg-white shadow-md"
                    }`}
                  >
                    <div className="w-8 h-8 bg-linear-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {user.email?.charAt(0).toUpperCase()}
                    </div>
                    <ChevronDown
                      size={16}
                      className={`hidden sm:block transition-transform duration-300 ${
                        isUserMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute -right-10 sm:right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      {/* User Info */}
                      <div className="p-4 bg-linear-to-r from-orange-50 to-amber-50 border-b border-gray-100">
                        <p className="font-semibold text-gray-800 truncate">
                          {user.email}
                        </p>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            isAdmin
                              ? "bg-purple-100 text-purple-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {isAdmin ? "Admin" : "Customer"}
                        </span>
                      </div>

                      {/* Menu Items */}
                      <div className="p-2">
                        {isAdmin && (
                          <Link
                            to="/dashboard"
                            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-xl transition-colors sm:hidden"
                          >
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                          </Link>
                        )}
                        <Link
                          to="/my-orders"
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-colors"
                        >
                          <ClipboardList size={18} />
                          <span>My Orders</span>
                        </Link>
                        <Link
                          to="/profile"
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-colors"
                        >
                          <User size={18} />
                          <span>Profile</span>
                        </Link>
                      </div>

                      {/* Sign Out */}
                      <div className="p-2 border-t border-gray-100">
                        <button
                          onClick={handleSignOut}
                          disabled={isLoggingOut}
                          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
                        >
                          <LogOut size={18} />
                          <span>
                            {isLoggingOut ? "Logging out..." : "Log Out"}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/auth"
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    isScrolled
                      ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/30"
                      : "bg-white/90 text-orange-600 hover:bg-white shadow-md"
                  }`}
                >
                  <LogIn size={18} />
                  <span className="hidden sm:inline">Login</span>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden p-2 rounded-xl transition-all duration-300 ${
                  isScrolled
                    ? "bg-gray-100 hover:bg-gray-200"
                    : "bg-white/90 hover:bg-white shadow-md"
                }`}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? "max-h-96 border-t border-gray-100" : "max-h-0"
          }`}
        >
          <nav className="px-4 py-4 space-y-2 bg-white/95 backdrop-blur-lg">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-orange-50"
                  }`
                }
              >
                <link.icon size={20} />
                <span>{link.label}</span>
                <span className="text-sm opacity-70">({link.labelAr})</span>
              </NavLink>
            ))}

            {isAdmin && (
              <Link
                to="/dashboard"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 transition-colors"
              >
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Overlay للموبايل */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
