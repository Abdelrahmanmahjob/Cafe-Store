import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import PopularProducts from "../components/PopularProducts"
import { Coffee, ArrowRight, Star, ChevronRight } from "lucide-react"

export default function Home() {
  const { user } = useAuth()

  const features = [
    {
      imageUrl: "/imgs/chose-coffee.png",
      title: "choose your coffee",
      description: "there are 20+ coffees for you",
    },
    {
      imageUrl: "/imgs/food-truck 1.png",
      title: "we delivery it to you",
      description: "Choose delivery service",
    },
    {
      imageUrl: "/imgs/coffee-cup 1.png",
      title: "Enjoy your coffee",
      description: "Enjoy your coffee at home",
    },
  ]

  const popularItems = [
    {
      name: "Cappuccino",
      price: 4.99,
      image: "/imgs/cappuccino.jpg",
      rating: 4.8,
    },
    {
      name: "Latte",
      price: 5.49,
      image: "/imgs/latte.jpg",
      rating: 4.9,
    },
    {
      name: "Espresso",
      price: 3.99,
      image: "/imgs/espresso.jpg",
      rating: 4.7,
    },
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-linear-to-br from-orange-50 via-amber-50 to-orange-100">
          <div className="absolute inset-0 bg-[url('/imgs/pattern.svg')] opacity-10"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
          <div className="hidden lg:block absolute top-0 right-0 ">
            <img src="/imgs/bg_img_hero.svg" alt="" />
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-6">
                ☕ Welcome to Cafe Street
              </span>
              <h1 className="text-2xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Start Your Day with
                <span className="block text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">
                  Perfect Coffee
                </span>
              </h1>
              <p className="text-sm sm:text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                Experience the rich flavors of expertly crafted coffee. From our
                roastery to your cup, we deliver happiness in every sip.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
                >
                  <span>Order Now</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <span>View Menu</span>
                  <ChevronRight size={20} />
                </Link>
              </div>

              {/* Stats */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8 mt-12">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">10k+</p>
                  <p className="text-sm text-gray-500">Happy Customers</p>
                </div>
                <div className="w-px h-0 sm:h-12 bg-gray-200"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">50+</p>
                  <p className="text-sm text-gray-500">Coffee Varieties</p>
                </div>
                <div className="w-px h-0 sm:h-12 bg-gray-200"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">4.9</p>
                  <p className="text-sm text-gray-500">Rating</p>
                </div>
              </div>
            </div>

            {/* Image/Illustration */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Decorative circles */}
                <div className="absolute inset-0 bg-linear-to-br from-orange-200 to-amber-200 rounded-full opacity-30 blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 aspect-square bg-linear-to-br from-orange-400 to-amber-400 rounded-full opacity-20"></div>

                {/* Coffee cup image */}
                <div className="relative z-10 -top-5 right-1 flex items-center justify-center h-full">
                  <div className="text-center">
                    <img src="/imgs/coffe-hero-bg.webp" alt="" />
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-10 right-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
                  <div className="flex items-center gap-2">
                    <Star
                      className="text-yellow-400 fill-yellow-400"
                      size={24}
                    />
                    <span className="font-bold text-gray-800">4.9</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How to use delivery{" "}
              <span className="relative inline-block z-10">
                service
                <span className="absolute left-0 -bottom-1 -rotate-1 w-full h-1 bg-[#ffcc00] z-50 rounded-full"></span>
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're committed to providing you with <br />
              the best coffee experience
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-linear-to-b from-orange-50 to-transparent text-center rounded-3xl hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 ">
                  <img src={feature.imageUrl} alt="" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative w-full bg-[#f9f3e5] bg-[url('/imgs/about-bg.png')] py-16 md:py-24 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Side: Image */}
            <div className="relative flex justify-center md:justify-start">
              <div className="relative p-2 bg-white rounded-2xl shadow-xl max-w-sm md:max-w-md w-full transform transition-transform hover:scale-[1.02] duration-500">
                <div className="overflow-hidden rounded-xl bg-gray-200 aspect-3/4">
                  <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Latte Art"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Side: Content */}
            <div className="text-left md:pl-8">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                About{" "}
                <span className="relative inline-block">
                  us
                  <span className="absolute left-0 bottom-1 w-full h-1 bg-[#ffcc00] -z-10 rounded-full"></span>
                </span>
              </h2>

              <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a] mb-4 leading-tight">
                We provide quality coffee,
                <br className="hidden md:block" /> and ready to deliver.
              </h3>

              <p className="text-gray-500 bg-amber-50/90 p-3 rounded-xl text-base leading-relaxed mb-8 max-w-lg">
                We are a company that makes and distributes delicious drinks.
                our main product is made with a secret recipe and available in
                stores worldwide.
              </p>

              <Link
                to="/menu"
                className="inline-block bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Get your coffee
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Popular Products Section - بيانات حقيقية */}
      <PopularProducts limit={6} />

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-orange-500 to-amber-500 bg-[url('/imgs/sub-bg.png')] bg-no-repeat bg-cover">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to taste the best coffee?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of coffee lovers and start your journey with us
            today. First order gets 20% off!
          </p>
          <Link
            to={user ? "/menu" : "/auth"}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <span>{user ? "Browse Menu" : "Get Started"}</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
