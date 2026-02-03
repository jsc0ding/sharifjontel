import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import { useCartStore } from '../store/store'
import uz from '../i18n/uz.json'

export default function Checkout() {
  const { items, clearCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Tashkent',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 500000 ? 0 : 50000
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="card p-12">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">{uz.checkout.orderPlaced}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Buyurtma raqami: <span className="font-bold text-primary">#ORD-2024-001234</span>
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Sizga email orqali tasdiqlash yuborildi. Buyurtmangiz 24 soat ichida yetkaziladi.
          </p>
          <Link to="/" className="btn-primary inline-block">
            Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-8">Savat bo'sh</p>
        <Link to="/products" className="btn-primary inline-block">
          Xaridni davom ettirish
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/cart" className="flex items-center gap-2 text-primary hover:text-blue-700 mb-8">
        <ArrowLeft className="w-4 h-4" />
        {uz.common.back}
      </Link>

      <h1 className="text-3xl font-bold mb-8">{uz.checkout.title}</h1>

      {/* Steps */}
      <div className="flex gap-4 mb-8">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex-1">
            <div className={`h-2 rounded-full ${s <= step ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />
            <p className="text-xs mt-2 text-center text-gray-600 dark:text-gray-400">
              {s === 1 ? 'Yetkazib berish' : s === 2 ? 'To\'lov' : 'Tasdiqlash'}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handlePlaceOrder} className="space-y-8">
            {/* Shipping Info */}
            {step === 1 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-6">{uz.checkout.shippingInfo}</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder={uz.checkout.firstName}
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder={uz.checkout.lastName}
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder={uz.checkout.email}
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-field mb-4"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder={uz.checkout.phone}
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="input-field mb-4"
                  required
                />
                <input
                  type="text"
                  name="address"
                  placeholder={uz.checkout.address}
                  value={formData.address}
                  onChange={handleInputChange}
                  className="input-field mb-4"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option>Tashkent</option>
                    <option>Samarkand</option>
                    <option>Bukhara</option>
                    <option>Fergana</option>
                  </select>
                  <input
                    type="text"
                    name="zipCode"
                    placeholder={uz.checkout.zipCode}
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                </div>
              </div>
            )}

            {/* Payment Info */}
            {step === 2 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-6">{uz.checkout.billingInfo}</h2>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder={uz.checkout.cardNumber}
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className="input-field mb-4"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder={uz.checkout.expiryDate}
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder={uz.checkout.cvv}
                    value={formData.cvv}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>
              </div>
            )}

            {/* Review */}
            {step === 3 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-6">Buyurtmani tekshirish</h2>
                <div className="space-y-4">
                  <div className="pb-4 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Yetkazib berish manzili:</p>
                    <p className="font-semibold">
                      {formData.firstName} {formData.lastName}, {formData.address}, {formData.city}
                    </p>
                  </div>
                  <div className="pb-4 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Aloqa:</p>
                    <p className="font-semibold">{formData.email} • {formData.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">To'lov usuli:</p>
                    <p className="font-semibold">Karta: ***{formData.cardNumber?.slice(-4) || '----'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-secondary flex-1"
                >
                  {uz.common.back}
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="btn-primary flex-1"
                >
                  {uz.common.continue}
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  {uz.checkout.placeOrder}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">{uz.checkout.orderSummary}</h2>
            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700 max-h-64 overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-semibold">
                    {(item.price * item.quantity).toLocaleString('uz-UZ')} so'm
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{uz.cart.subtotal}</span>
                <span>{subtotal.toLocaleString('uz-UZ')} so'm</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{uz.cart.shipping}</span>
                <span>{shipping === 0 ? 'Bepul' : shipping.toLocaleString('uz-UZ') + ' so\'m'}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{uz.cart.tax}</span>
                <span>{tax.toLocaleString('uz-UZ')} so'm</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bold">{uz.cart.total}</span>
              <span className="text-2xl font-bold text-primary">
                {total.toLocaleString('uz-UZ')} so'm
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
