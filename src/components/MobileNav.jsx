import { Link, useLocation } from 'react-router-dom'
import { Home, ShoppingBag, Zap, ShoppingCart, BookOpen } from 'lucide-react'
import { useCartStore } from '../store/store'

export default function MobileNav() {
  const location = useLocation()
  const { items } = useCartStore()

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const navItems = [
    { path: '/', icon: Home, label: 'Bosh sahifa' },
    { path: '/products', icon: ShoppingBag, label: 'Mahsulotlar' },
    { path: '/deals', icon: Zap, label: 'Taklif' },
    { path: '/catalog', icon: BookOpen, label: 'Katalog' },
    { path: '/cart', icon: ShoppingCart, label: 'Savatcha', badge: cartCount },
  ]

  const getPageTitle = () => {
    const current = navItems.find(item => item.path === location.pathname)
    return current ? current.label : 'Sharifjon'
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40">
      {/* Page Title */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 px-4 py-2 text-center">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">
          {getPageTitle()}
        </p>
      </div>

      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-around h-16">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = item.path === location.pathname
            
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  backgroundColor: isActive ? 'rgba(0, 102, 255, 0.1)' : 'transparent',
                }}
                className="flex flex-col items-center justify-center w-full h-full gap-1 relative"
              >
                <div className="relative">
                  <Icon 
                    style={{
                      color: isActive ? '#0066FF' : '#9CA3AF',
                    }}
                    className="w-5 h-5 relative z-10"
                  />
                  {item.badge > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span 
                  style={{
                    color: isActive ? '#0066FF' : '#9CA3AF',
                    fontWeight: isActive ? 'bold' : 'normal',
                  }}
                  className="text-xs relative z-10"
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
