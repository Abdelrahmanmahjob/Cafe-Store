// AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react"
import { auth, db } from "../lib/firebase"
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendEmailVerification,
} from "firebase/auth"
import { doc, getDoc, setDoc } from "firebase/firestore"

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  // دالة لجلب الدور من Firestore (بديلة لجدول Profiles في Supabase)
  const checkUserRole = async (userId) => {
    if (!userId) {
      setIsAdmin(false)
      return
    }

    try {
      const docRef = doc(db, "profiles", userId)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        setIsAdmin(data?.role === "admin")
      } else {
        setIsAdmin(false)
      }
    } catch (err) {
      console.error("Error checking user role in Firestore:", err)
      setIsAdmin(false)
    }
  }

  useEffect(() => {
    // الاستماع لتغييرات حالة المصادقة (بديلة لـ onAuthStateChange)
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser)
        await checkUserRole(currentUser.uid)
      } else {
        setUser(null)
        setIsAdmin(false)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // دالة التسجيل (Sign Up)
  const signUp = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      )
      const newUser = userCredential.user

      // إنشاء مستند Profile للمستخدم الجديد في Firestore (خطوة ضرورية)
      await setDoc(doc(db, "profiles", newUser.uid), {
        email: email,
        role: "user", // القيمة الافتراضية
        createdAt: new Date().toISOString(),
      })

      // إرسال بريد تحقق (اختياري حسب منطق مشروعك)
      await sendEmailVerification(newUser)

      return {
        data: userCredential,
        error: null,
        requiresEmailConfirmation: true,
      }
    } catch (err) {
      return { data: null, error: err }
    }
  }

  // دالة تسجيل الدخول (Sign In)
  const signIn = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      )
      return { data: userCredential, error: null }
    } catch (err) {
      return { data: null, error: err }
    }
  }

  // دالة تسجيل الخروج (Sign Out)
  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
      return { error: null }
    } catch (err) {
      return { error: err }
    }
  }

  const value = { user, isAdmin, loading, signUp, signIn, signOut }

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
