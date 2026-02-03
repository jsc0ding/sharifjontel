import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'
import { useCartStore } from '../store/store'
import uz from '../i18n/uz.json'

export default function Cart() {
  const { items, removeItem, updateQuantity } = useCartStore()

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 500000 ? 0 : 50000
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">{uz.cart.title}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{uz.cart.empty}</p>
        <Link to="/products" className="btn-primary inline-block">
          {uz.cart.continueShopping}
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/products" className="flex items-center gap-2 text-primary hover:text-blue-700 mb-8">
        <ArrowLeft className="w-4 h-4" />
        {uz.common.back}
      </Link>

      <h1 className="text-3xl font-bold mb-8">{uz.cart.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="card divide-y divide-gray-200 dark:divide-gray-700">
            {items.map(item => (
              <div key={item.id} className="p-6 flex gap-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg bg-gray-100 dark:bg-gray-800"
                />
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {item.brand}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-1 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">
                        {(item.price * item.quantity).toLocaleString('uz-UZ')} so'm
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {item.price.toLocaleString('uz-UZ')} so'm x {item.quantity}
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">{uz.cart.orderSummary}</h2>
            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{uz.cart.subtotal}</span>
                <span>{subtotal.toLocaleString('uz-UZ')} so'm</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{uz.cart.shipping}</span>
                <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                  {shipping === 0 ? 'Bepul' : shipping.toLocaleString('uz-UZ') + ' so\'m'}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{uz.cart.tax}</span>
                <span>{tax.toLocaleString('uz-UZ')} so'm</span>
              </div>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-lg">{uz.cart.total}</span>
              <span className="text-2xl font-bold text-primary">
                {total.toLocaleString('uz-UZ')} so'm
              </span>
            </div>
            <Link to="/checkout" className="btn-primary w-full block text-center mb-3">
              {uz.cart.proceedCheckout}
            </Link>
            <Link to="/products" className="btn-secondary w-full block text-center">
              {uz.cart.continueShopping}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
