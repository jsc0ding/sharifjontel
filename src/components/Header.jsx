import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, User, Moon, Sun, Menu, X } from 'lucide-react'
import { useThemeStore, useCartStore } from '../store/store'
import uz from '../i18n/uz.json'

export default function Header() {
  const { isDark, toggleTheme } = useThemeStore()
  const { items } = useCartStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className={`${isDark ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img src="/sharifjon.png" alt="Sharifjon" className="w-8 h-8 rounded-lg object-cover" />
              <span className="font-bold text-xl text-gray-900 dark:text-white">
                {uz.header.title}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/products" className="text-gray-600 dark:text-gray-300 hover:text-primary transition font-medium">
                Mahsulotlar
              </Link>
              <Link to="/deals" className="text-gray-600 dark:text-gray-300 hover:text-primary transition font-medium">
                Taklif va chegirmalar
              </Link>
              <Link to="/catalog" className="text-gray-600 dark:text-gray-300 hover:text-primary transition font-medium">
                Katalog
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-xs mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder={uz.common.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
              </button>

              <Link to="/cart" className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition hidden md:block">
                <ShoppingCart className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link to="/profile" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition">
                <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition hidden"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-gray-100 dark:border-gray-800 hidden">
              <div className="py-4 space-y-3">
                <input
                  type="text"
                  placeholder={uz.common.search}
                  className="input-field"
                />
                <Link to="/products" className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary">
                  {uz.header.categories}
                </Link>
                <Link to="/deals" className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary">
                  {uz.header.deals}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
