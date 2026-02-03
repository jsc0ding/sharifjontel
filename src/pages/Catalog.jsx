import { useState } from 'react'
import { Grid, List, ChevronDown } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useCartStore, useNotificationStore } from '../store/store'
import { products, categories } from '../data/products'
import uz from '../i18n/uz.json'

export default function Catalog() {
  const { addItem } = useCartStore()
  const { addNotification } = useNotificationStore()
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState([0, 15000000])

  let filtered = products

  if (selectedCategory) {
    filtered = filtered.filter(p => p.category === selectedCategory)
  }

  filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

  if (sortBy === 'priceAsc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price)
  } else if (sortBy === 'priceDesc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price)
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-blue-500 to-blue-600 text-white py-12 sm:py-16 px-2 sm:px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mb-48"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-3">Katalog</h1>
          <p className="text-blue-100 text-lg">Barcha mahsulotlarni ko'ring va eng yaxshi taklif tanlang</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 sm:gap-8">
          {/* Sidebar - Fixed on large screens */}
          <div className="lg:col-span-1">
            <div className="space-y-4 sm:space-y-6 lg:sticky lg:top-24">
              {/* Categories */}
              <div className="card p-4 sm:p-5 border-l-4 border-primary bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                <h3 className="font-bold mb-4 text-sm sm:text-base flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  Kategoriyalar
                </h3>
                <div className="space-y-1.5 sm:space-y-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`block w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg transition text-xs sm:text-sm font-medium ${
                      selectedCategory === null
                        ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    Barcha
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`block w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg transition text-xs sm:text-sm font-medium ${
                        selectedCategory === cat.name
                          ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="card p-4 sm:p-5 border-l-4 border-accent bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                <h3 className="font-bold mb-4 text-sm sm:text-base flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Narx oralig'i
                </h3>
                <div className="space-y-4 sm:space-y-5">
                  <div>
                    <label className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold">Minimal</label>
                    <input
                      type="range"
                      min="0"
                      max="15000000"
                      step="100000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full accent-primary"
                    />
                    <p className="text-xs sm:text-sm font-bold mt-2 text-primary">
                      {priceRange[0].toLocaleString('uz-UZ')} so'm
                    </p>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold">Maksimal</label>
                    <input
                      type="range"
                      min="0"
                      max="15000000"
                      step="100000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-primary"
                    />
                    <p className="text-xs sm:text-sm font-bold mt-2 text-primary">
                      {priceRange[1].toLocaleString('uz-UZ')} so'm
                    </p>
                  </div>
                </div>
              </div>

              {/* Specs */}
              <div className="card p-4 sm:p-5 border-l-4 border-green-500 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                <h3 className="font-bold mb-4 text-sm sm:text-base flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                  Xususiyatlar
                </h3>
                <div className="space-y-2 sm:space-y-2.5">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition">
                    <input type="checkbox" className="rounded accent-primary" />
                    <span className="text-xs sm:text-sm">8GB+ RAM</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition">
                    <input type="checkbox" className="rounded accent-primary" />
                    <span className="text-xs sm:text-sm">256GB+ Xotira</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition">
                    <input type="checkbox" className="rounded accent-primary" />
                    <span className="text-xs sm:text-sm">5000mAh+ Batareya</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition">
                    <input type="checkbox" className="rounded accent-primary" />
                    <span className="text-xs sm:text-sm">50MP+ Kamera</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-5">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 card p-4 sm:p-5 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-b-2 border-primary">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {filtered.length} mahsulot topildi
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                <div className="flex gap-1 sm:gap-2 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 sm:p-2 rounded transition font-semibold ${
                      viewMode === 'grid'
                        ? 'bg-primary text-white shadow-lg'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 sm:p-2 rounded transition font-semibold ${
                      viewMode === 'list'
                        ? 'bg-primary text-white shadow-lg'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <List className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
                <div className="relative flex-1 sm:flex-none">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input-field pr-8 sm:pr-10 appearance-none text-xs sm:text-sm font-medium"
                  >
                    <option value="newest">Eng yangi</option>
                    <option value="priceAsc">Narx: Kam → Ko'p</option>
                    <option value="priceDesc">Narx: Ko'p → Kam</option>
                    <option value="rating">Reyting</option>
                  </select>
                  <ChevronDown className="absolute right-2 sm:right-3 top-2 sm:top-3 w-3 h-3 sm:w-4 sm:h-4 pointer-events-none text-gray-400" />
                </div>
              </div>
            </div>

            {/* Products */}
            {filtered.length > 0 ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-6">
                  {filtered.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {filtered.map(product => (
                    <div key={product.id} className="card p-3 sm:p-5 flex gap-3 sm:gap-5 hover:shadow-lg transition border-l-4 border-primary">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-lg shadow-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-sm sm:text-lg mb-1 text-gray-900 dark:text-white">{product.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-2 font-semibold">
                          {product.brand}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-lg sm:text-2xl font-bold text-primary">
                            {product.price.toLocaleString('uz-UZ')} so'm
                          </p>
                          <button 
                            onClick={(e) => {
                              e.preventDefault()
                              addItem(product)
                              addNotification(`${product.name} savatga qo'shildi`, 'success')
                            }}
                            className="btn-primary text-xs sm:text-sm px-3 sm:px-5 py-1.5 sm:py-2 shadow-lg hover:shadow-xl transition"
                          >
                            Savatga qo'shish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center py-12 sm:py-16 card bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                <div className="text-5xl mb-4">📦</div>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-lg font-semibold">
                  Mahsulotlar topilmadi
                </p>
                <p className="text-gray-500 dark:text-gray-500 text-xs sm:text-sm mt-2">
                  Boshqa filtrlash parametrlarini sinab ko'ring
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
