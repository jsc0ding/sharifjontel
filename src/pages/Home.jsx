import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Truck, Shield, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import uz from '../i18n/uz.json'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const featured = products.slice(0, 4)
  const newArrivals = products.slice(4, 8)

  const slides = [
    {
      title: 'Eng yangi smartfonlar',
      subtitle: 'Eng yaxshi narxlarda eng yaxshi texnologiya',
      image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=800&h=400&fit=crop',
      color: 'from-blue-600 to-blue-400'
    },
    {
      title: 'Premium telefonlar',
      subtitle: 'Yuqori sifat va dizayn',
      image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=800&h=400&fit=crop',
      color: 'from-purple-600 to-purple-400'
    },
    {
      title: 'Arzon narxlar',
      subtitle: 'Sifat va narx muvozanati',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=400&fit=crop',
      color: 'from-green-600 to-green-400'
    },
    {
      title: 'Yangi koleksiya',
      subtitle: 'Eng so\'nggi modellar',
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=400&fit=crop',
      color: 'from-red-600 to-red-400'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div>
      {/* Carousel Hero Section */}
      <section className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden rounded-lg mx-2 sm:mx-4 mt-2 sm:mt-4 mb-6 sm:mb-8">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`bg-gradient-to-r ${slide.color} h-full flex items-center`}>
              <div className="max-w-7xl mx-auto w-full px-2 sm:px-4 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 items-center">
                <div className="text-white">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4">{slide.title}</h1>
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-4 sm:mb-8">{slide.subtitle}</p>
                  <Link to="/products" className="inline-flex items-center gap-2 bg-white text-primary px-4 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base">
                    {uz.common.buy}
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </div>
                <div className="hidden md:block">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-1 sm:p-2 rounded-full transition"
        >
          <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-900" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-1 sm:p-2 rounded-full transition"
        >
          <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-900" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-1 sm:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition ${
                index === currentSlide ? 'bg-white w-6 sm:w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 dark:bg-gray-900 py-8 sm:py-12 px-2 sm:px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base mb-0.5 sm:mb-1">Tez yetkazib berish</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Tashkentda 24 soat ichida</p>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base mb-0.5 sm:mb-1">Bepul yetkazib berish</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">500,000 so'mdan yuqori</p>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base mb-0.5 sm:mb-1">Xavfsiz xarid</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">30 kunlik qaytarish</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 py-8 sm:py-16">
        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">{uz.home.featured}</h2>
          <Link to="/products" className="text-primary hover:text-blue-700 font-semibold flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
            {uz.home.viewAll}
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 py-8 sm:py-16">
        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">{uz.home.newArrivals}</h2>
          <Link to="/products" className="text-primary hover:text-blue-700 font-semibold flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
            {uz.home.viewAll}
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
