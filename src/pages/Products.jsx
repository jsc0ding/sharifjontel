import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import uz from '../i18n/uz.json'

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState([0, 15000000])
  const [showFilters, setShowFilters] = useState(false)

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
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-8">{uz.products.allProducts}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-8">
        {/* Sidebar Filters */}
        <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="space-y-3 sm:space-y-6">
            {/* Categories */}
            <div className="card p-3 sm:p-4">
              <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{uz.products.categories}</h3>
              <div className="space-y-1 sm:space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`block w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition text-sm sm:text-base ${
                    selectedCategory === null
                      ? 'bg-primary text-white'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  Barcha
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`block w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition text-sm sm:text-base ${
                      selectedCategory === cat.name
                        ? 'bg-primary text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="card p-3 sm:p-4">
              <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{uz.products.priceRange}</h3>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Min</label>
                  <input
                    type="range"
                    min="0"
                    max="15000000"
                    step="100000"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full"
                  />
                  <p className="text-xs sm:text-sm font-semibold mt-1 sm:mt-2">
                    {priceRange[0].toLocaleString('uz-UZ')} so'm
                  </p>
                </div>
                <div>
                  <label className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Max</label>
                  <input
                    type="range"
                    min="0"
                    max="15000000"
                    step="100000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <p className="text-xs sm:text-sm font-semibold mt-1 sm:mt-2">
                    {priceRange[1].toLocaleString('uz-UZ')} so'm
                  </p>
                </div>
              </div>
            </div>

            {/* Specs Filter */}
            <div className="card p-3 sm:p-4">
              <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{uz.products.specs}</h3>
              <div className="space-y-1.5 sm:space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs sm:text-sm">8GB+ RAM</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs sm:text-sm">256GB+ Storage</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs sm:text-sm">5000mAh+ Battery</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs sm:text-sm">50MP+ Camera</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {/* Sort Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              {filtered.length} mahsulot topildi
            </p>
            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden btn-secondary text-xs sm:text-sm px-2 sm:px-4 py-1.5 sm:py-2"
              >
                {uz.products.filter}
              </button>
              <div className="relative flex-1 sm:flex-none">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-field pr-8 sm:pr-10 appearance-none text-xs sm:text-sm"
                >
                  <option value="newest">{uz.products.newest}</option>
                  <option value="priceAsc">{uz.products.priceAsc}</option>
                  <option value="priceDesc">{uz.products.priceDesc}</option>
                  <option value="rating">{uz.products.rating}</option>
                </select>
                <ChevronDown className="absolute right-2 sm:right-3 top-2 sm:top-3 w-3 h-3 sm:w-4 sm:h-4 pointer-events-none text-gray-400" />
              </div>
            </div>
          </div>

          {/* Products */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-6">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-lg">
                {uz.common.noResults}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
