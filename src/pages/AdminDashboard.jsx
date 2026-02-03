import { useState } from 'react'
import { BarChart3, ShoppingBag, Users, TrendingUp, Plus, Edit2, Trash2, Eye } from 'lucide-react'
import { products } from '../data/products'
import { useNotificationStore } from '../store/store'
import uz from '../i18n/uz.json'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [productsList, setProductsList] = useState(products)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    price: '',
    originalPrice: '',
    description: ''
  })
  const [editingId, setEditingId] = useState(null)
  const { addNotification } = useNotificationStore()

  const stats = [
    { label: uz.admin.totalOrders, value: '1,234', icon: ShoppingBag, color: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: uz.admin.revenue, value: '2.5B so\'m', icon: TrendingUp, color: 'bg-green-100 dark:bg-green-900/30' },
    { label: uz.admin.totalUsers, value: '5,678', icon: Users, color: 'bg-purple-100 dark:bg-purple-900/30' },
    { label: uz.admin.totalProducts, value: '156', icon: ShoppingBag, color: 'bg-orange-100 dark:bg-orange-900/30' },
  ]

  const orders = [
    { id: 'ORD-001', customer: 'Ali Valiyev', total: '12,999,000 so\'m', status: 'delivered', date: '2024-01-28' },
    { id: 'ORD-002', customer: 'Fatima Karimova', total: '8,999,000 so\'m', status: 'processing', date: '2024-01-29' },
    { id: 'ORD-003', customer: 'Sherzod Abdullayev', total: '4,999,000 so\'m', status: 'pending', date: '2024-01-30' },
    { id: 'ORD-004', customer: 'Gulnora Shodmonova', total: '9,999,000 so\'m', status: 'shipped', date: '2024-01-31' },
  ]

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200',
      processing: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200',
      shipped: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200',
      delivered: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200',
      cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200',
    }
    return colors[status] || colors.pending
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      addNotification('Mahsulot nomi va narxini to\'ldiring!', 'error')
      return
    }

    const product = {
      id: Math.max(...productsList.map(p => p.id), 0) + 1,
      name: newProduct.name,
      brand: newProduct.brand || 'Unknown',
      price: parseInt(newProduct.price),
      originalPrice: parseInt(newProduct.originalPrice) || parseInt(newProduct.price),
      description: newProduct.description || '',
      image: 'https://via.placeholder.com/200',
      category: newProduct.brand || 'Other',
      inStock: true,
      rating: 4.5,
      reviews: 0,
      specs: {
        ram: '8GB',
        storage: '128GB',
        battery: '5000mAh',
        camera: '48MP',
        display: '6.1 inch',
        processor: 'Standard'
      }
    }

    setProductsList([...productsList, product])
    setNewProduct({ name: '', brand: '', price: '', originalPrice: '', description: '' })
    setShowAddProduct(false)
    addNotification('Mahsulot qo\'shildi!', 'success')
  }

  const handleDeleteProduct = (id) => {
    if (confirm('Mahsulotni o\'chirishni xohlaysizmi?')) {
      setProductsList(productsList.filter(p => p.id !== id))
      addNotification('Mahsulot o\'chirildi!', 'success')
    }
  }

  const handleEditProduct = (product) => {
    setEditingId(product.id)
    setNewProduct({
      name: product.name,
      brand: product.brand,
      price: product.price.toString(),
      originalPrice: product.originalPrice.toString(),
      description: product.description
    })
    setShowAddProduct(true)
  }

  const handleUpdateProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      addNotification('Mahsulot nomi va narxini to\'ldiring!', 'error')
      return
    }

    setProductsList(productsList.map(p => 
      p.id === editingId 
        ? {
            ...p,
            name: newProduct.name,
            brand: newProduct.brand,
            price: parseInt(newProduct.price),
            originalPrice: parseInt(newProduct.originalPrice) || parseInt(newProduct.price),
            description: newProduct.description
          }
        : p
    ))
    setNewProduct({ name: '', brand: '', price: '', originalPrice: '', description: '' })
    setEditingId(null)
    setShowAddProduct(false)
    addNotification('Mahsulot yangilandi!', 'success')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{uz.admin.dashboard}</h1>
          <p className="text-gray-600 dark:text-gray-400">Xush kelibsiz, Admin</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 dark:border-gray-800">
          {['dashboard', 'products', 'orders', 'users'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              {tab === 'dashboard' && 'Boshqaruv paneli'}
              {tab === 'products' && uz.admin.products}
              {tab === 'orders' && uz.admin.orders}
              {tab === 'users' && uz.admin.users}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <div key={i} className="card p-6">
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                )
              })}
            </div>

            {/* Charts & Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chart */}
              <div className="lg:col-span-2 card p-6">
                <h2 className="text-xl font-bold mb-6">Sotuvlar grafigi</h2>
                <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-gray-400" />
                </div>
              </div>

              {/* Recent Orders */}
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-6">So'nggi buyurtmalar</h2>
                <div className="space-y-3">
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} className="pb-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
                      <p className="font-semibold text-sm">{order.id}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{order.customer}</p>
                      <span className={`inline-block text-xs px-2 py-1 rounded mt-1 ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">{uz.admin.products}</h2>
              <button
                onClick={() => setShowAddProduct(!showAddProduct)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                {uz.admin.addProduct}
              </button>
            </div>

            {showAddProduct && (
              <div className="card p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">{editingId ? 'Mahsulotni tahrirlash' : uz.admin.addProduct}</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input 
                    type="text" 
                    placeholder="Mahsulot nomi" 
                    className="input-field" 
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Brend" 
                    className="input-field" 
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                  />
                  <input 
                    type="number" 
                    placeholder="Narx" 
                    className="input-field" 
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  />
                  <input 
                    type="number" 
                    placeholder="Asl narx" 
                    className="input-field" 
                    value={newProduct.originalPrice}
                    onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})}
                  />
                </div>
                <textarea 
                  placeholder="Tavsif" 
                  className="input-field mb-4 h-24" 
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                />
                <div className="flex gap-3">
                  <button 
                    onClick={editingId ? handleUpdateProduct : handleAddProduct}
                    className="btn-primary flex-1"
                  >
                    {editingId ? 'Yangilash' : uz.common.save}
                  </button>
                  <button 
                    onClick={() => {
                      setShowAddProduct(false)
                      setEditingId(null)
                      setNewProduct({ name: '', brand: '', price: '', originalPrice: '', description: '' })
                    }} 
                    className="btn-secondary flex-1"
                  >
                    {uz.common.cancel}
                  </button>
                </div>
              </div>
            )}

            <div className="card overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Mahsulot</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Brend</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Narx</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Zaxira</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Amallar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {productsList.slice(0, 5).map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt="" className="w-10 h-10 rounded object-cover" />
                          <span className="font-semibold">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{product.brand}</td>
                      <td className="px-6 py-4 font-semibold">{product.price.toLocaleString('uz-UZ')} so'm</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          product.inStock
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                        }`}>
                          {product.inStock ? 'Bor' : 'Yo\'q'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleEditProduct(product)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">{uz.admin.orders}</h2>
            <div className="card overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Buyurtma</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Mijoz</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Jami</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Holati</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Sana</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Amallar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-6 py-4 font-semibold">{order.id}</td>
                      <td className="px-6 py-4">{order.customer}</td>
                      <td className="px-6 py-4 font-semibold">{order.total}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{order.date}</td>
                      <td className="px-6 py-4">
                        <button className="text-primary hover:text-blue-700 font-semibold text-sm">
                          {uz.admin.viewOrder}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">{uz.admin.users}</h2>
            <div className="card p-6">
              <p className="text-gray-600 dark:text-gray-400">Foydalanuvchilar ro'yxati</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
