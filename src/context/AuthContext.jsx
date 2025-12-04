// AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react"
import { supabase } from "../lib/supabase"

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  // دالة لجلب الدور من جدول Profiles
  const checkUserRole = async (userId) => {
    if (!userId) {
      setIsAdmin(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single()

      if (error) {
        console.error("Error checking user role:", error)
        setIsAdmin(false)
        return
      }

      setIsAdmin(data?.role === "admin")
    } catch (err) {
      console.error("Unexpected error in checkUserRole:", err)
      setIsAdmin(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    // 1. فحص المستخدم الحالي عند تحميل الصفحة لأول مرة
    const getInitialSession = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession()

        if (error) {
          console.error("Error getting session:", error)
          if (isMounted) setLoading(false)
          return
        }

        if (session?.user && isMounted) {
          setUser(session.user)
          await checkUserRole(session.user.id)
        }
      } catch (err) {
        console.error("Unexpected error in getInitialSession:", err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    getInitialSession()

    // 2. الاستماع لتغييرات حالة المصادقة
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth event:", event)

      if (!isMounted) return

      if (event === "SIGNED_IN" && session?.user) {
        setUser(session.user)
        // ⚠️ مهم: استخدم setTimeout لتجنب مشاكل التزامن
        setTimeout(async () => {
          if (isMounted) {
            await checkUserRole(session.user.id)
          }
        }, 0)
      } else if (event === "SIGNED_OUT") {
        setUser(null)
        setIsAdmin(false)
      } else if (event === "TOKEN_REFRESHED" && session?.user) {
        setUser(session.user)
      }
    })

    return () => {
      isMounted = false
      subscription?.unsubscribe()
    }
  }, [])

  // دالة التسجيل (Sign Up)
  const signUp = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        return { data: null, error }
      }

      return { data, error: null }
    } catch (err) {
      console.error("Unexpected error in signUp:", err)
      return {
        data: null,
        error: { message: "An unexpected error occurred during sign up" },
      }
    }
  }

  // دالة تسجيل الدخول (Sign In)
  const signIn = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.error("Sign in error:", error)
        return { data: null, error }
      }

      // ⚠️ لا تحتاج لاستدعاء checkUserRole هنا
      // لأن onAuthStateChange ستتعامل معه

      return { data, error: null }
    } catch (err) {
      console.error("Unexpected error in signIn:", err)
      return {
        data: null,
        error: { message: "An unexpected error occurred during sign in" },
      }
    }
  }

  // دالة تسجيل الخروج (Sign Out)
  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()

      if (error) {
        console.error("Sign out error:", error)
        return { error }
      }

      // ⚠️ لا تحتاج لتعيين user و isAdmin هنا
      // لأن onAuthStateChange ستتعامل معه

      return { error: null }
    } catch (err) {
      console.error("Unexpected error in signOut:", err)
      return {
        error: { message: "An unexpected error occurred during sign out" },
      }
    }
  }

  const value = { user, isAdmin, loading, signUp, signIn, signOut }

  // ✅ شاشة التحميل الأساسية
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#FFFDF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D97706] mx-auto mb-4"></div>
          <div className="text-[#3E2723] font-bold text-xl">
            Initializing the application...
          </div>
        </div>
      </div>
    )
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
