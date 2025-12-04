import { useLocation } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"

export default function Layout({ children }) {
  const location = useLocation()

  // الصفحات التي لا تحتاج Header و Footer
  const noLayoutPages = ["/auth", "/dashboard"]
  const shouldShowLayout = !noLayoutPages.some((page) =>
    location.pathname.startsWith(page)
  )

  if (!shouldShowLayout) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5]">
      <Header />

      {/* Main Content - padding-top للهيدر الثابت */}
      <main className="flex-1 pt-16 sm:pt-20">{children}</main>

      <Footer />
    </div>
  )
}
