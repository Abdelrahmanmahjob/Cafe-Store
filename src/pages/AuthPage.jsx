// AuthPage.jsx
import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader2,
  Mail,
} from "lucide-react"

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(true)
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { signIn, signUp, loading, user, isAdmin } = useAuth()
  const navigate = useNavigate()

  // Redirect if user is already logged in
  useEffect(() => {
    if (user && !loading) {
      if (isAdmin) {
        navigate("/dashboard", { replace: true })
      } else {
        navigate("/", { replace: true })
      }
    }
  }, [user, isAdmin, loading, navigate])

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  const validatePassword = (password) => {
    return password.length >= 6
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setMessage("")

    // Validation
    if (!validateEmail(email)) {
      setError("❌ Please enter a valid email address")
      return
    }

    if (!validatePassword(password)) {
      setError("❌ Password must be at least 6 characters long")
      return
    }

    setIsSubmitting(true)

    try {
      let response

      if (isSignUp) {
        setMessage("Creating your account...")

        response = await signUp(email, password)

        if (!response?.error) {
          if (response.requiresEmailConfirmation) {
            setMessage(
              "✨ Account created! Please check your email to verify your account before logging in."
            )
            setEmail("")
            setPassword("")

            setTimeout(() => {
              setIsSignUp(false)
              setMessage(
                "📧 Email confirmation required. Please check your inbox."
              )
            }, 3000)
          } else {
            setMessage(
              "✨ Account created successfully! Redirecting to login..."
            )
            setEmail("")
            setPassword("")

            setTimeout(() => {
              setIsSignUp(false)
              setMessage("Please log in with your new account")
            }, 2000)
          }
        }
      } else {
        setMessage("Logging you in...")

        response = await signIn(email, password)

        if (!response?.error) {
          setMessage("✨ Welcome back! Redirecting...")
        }
      }

      // If API returned an error, display it and prevent any page reload/navigation here
      if (response?.error) {
        handleAuthError(response.error)
        return
      }
    } catch (err) {
      setError("❌ An unexpected error occurred. Please try again.")
      console.error("Submit error:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAuthError = (error) => {
    const errorMessage = error.message?.toLowerCase() || ""

    // معالجة أخطاء شائعة
    if (
      errorMessage.includes("invalid login credentials") ||
      errorMessage.includes("invalid email or password")
    ) {
      setError(
        "❌ Invalid email or password. Please check your credentials and try again."
      )
    } else if (errorMessage.includes("email not confirmed")) {
      setError(
        "📧 Please verify your email before logging in. Check your inbox for the confirmation link."
      )
    } else if (errorMessage.includes("user already registered")) {
      setError("⚠️ This email is already registered. Please log in instead.")
      setTimeout(() => {
        setIsSignUp(false)
        setError("")
      }, 2000)
    } else if (errorMessage.includes("user not found")) {
      setError("❌ No account found with this email. Please sign up first.")
    } else if (errorMessage.includes("password")) {
      setError("❌ Password must be at least 6 characters long.")
    } else if (errorMessage.includes("rate limit")) {
      setError("⏳ Too many attempts. Please wait a moment and try again.")
    } else if (
      errorMessage.includes("network") ||
      errorMessage.includes("fetch")
    ) {
      setError("🌐 Network error. Please check your internet connection.")
    } else {
      setError(`❌ ${error.message || "An error occurred. Please try again."}`)
    }
  }

  if (user && !loading) {
    return null
  }

  const primaryColor = "#FF9F43"

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F4ECD8] relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[url('/imgs/coffee-bg.png')] bg-no-repeat bg-center bg-cover"></div>

      <div className="relative w-full max-w-[420px] mx-4">
        <div className="px-8 py-12 sm:p-12 relative z-10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2 text-[#5D4037]">
              <img src="/imgs/Logo.svg" alt="Logo" />
            </div>
            <h2 className="text-2xl font-bold text-[#4A3B32]">
              {isSignUp ? "Create Account" : "Welcome Back!"}
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              {isSignUp ? "Join our coffee community" : "Sign in to continue"}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                <img className="w-4" src="/imgs/coffee-bean.png" alt="" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError("")
                }}
                placeholder="Email"
                disabled={isSubmitting}
                className="w-full bg-white/60 border-none placeholder-gray-500 text-[#4A3B32] py-3.5 pl-12 pr-4 rounded-xl focus:ring-2 focus:ring-[#D97706] focus:outline-none transition-all text-sm shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Password Input */}
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "password" : "text"}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError("")
                }}
                placeholder="Password (min. 6 characters)"
                disabled={isSubmitting}
                className="w-full bg-white/60 border-none placeholder-gray-500 text-[#4A3B32] py-3.5 pl-12 pr-10 rounded-xl focus:ring-2 focus:ring-[#D97706] focus:outline-none transition-all text-sm shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#D97706] transition-colors disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {!isSignUp && (
              <div className="flex justify-end">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-xs text-gray-600 hover:text-[#D97706] transition-colors font-medium"
                >
                  Forgot password?
                </a>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {message && !error && (
              <div className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-3 rounded-xl flex items-start gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
                {isSubmitting ? (
                  <Loader2 size={18} className="shrink-0 mt-0.5 animate-spin" />
                ) : (
                  <CheckCircle size={18} className="shrink-0 mt-0.5" />
                )}
                <p className="text-sm font-medium">{message}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full cursor-pointer bg-linear-to-r from-[#EA580C] to-[#D97706] hover:from-[#C2410C] hover:to-[#B45309] text-white font-bold py-3.5 rounded-full shadow-lg shadow-orange-500/30 transform active:scale-[0.98] transition-all duration-200 uppercase text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              disabled={isSubmitting || loading}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Please wait...</span>
                </>
              ) : isSignUp ? (
                "Create Account"
              ) : (
                "Log In"
              )}
            </button>

            {/* Switch Mode */}
            <div className="text-center text-sm">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp)
                  setError("")
                  setMessage("")
                  setEmail("")
                  setPassword("")
                }}
                className="font-medium cursor-pointer hover:text-opacity-80 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                style={{ color: primaryColor }}
                disabled={isSubmitting}
              >
                {isSignUp
                  ? "Already have an account? Log In"
                  : "Don't have an account? Sign Up"}
              </button>
            </div>
          </form>

          <div className="hidden md:block absolute -bottom-25 -right-10 w-28 h-28 md:w-50 md:h-50 pointer-events-none drop-shadow-2xl -rotate-6">
            <img
              className="w-full object-cover"
              src="/imgs/coffee-cup.png"
              alt="Coffee Cup"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
