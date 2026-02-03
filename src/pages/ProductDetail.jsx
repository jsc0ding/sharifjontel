import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, ShoppingCart, Heart, Share2, ChevronLeft } from 'lucide-react'
import { useCartStore } from '../store/store'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import uz from '../i18n/uz.json'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))
  const { addItem } = useCartStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-lg text-gray-600">{uz.common.noResults}</p>
      </div>
    )
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
  }

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Link to="/products" className="flex items-center gap-2 text-primary hover:text-blue-700 mb-8">
          <ChevronLeft className="w-4 h-4" />
          {uz.common.back}
        </Link>

        {/* Product Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Images */}
          <div>
            <div className="card p-4 mb-4 bg-gray-50 dark:bg-gray-800">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                    selectedImage === i
                      ? 'border-primary'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.brand}</p>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 dark:text-gray-400">
                {product.rating} ({product.reviews} {uz.productDetail.reviewsCount})
              </span>
            </div>

            {/* Price */}
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-primary">
                  {product.price.toLocaleString('uz-UZ')} so'm
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      {product.originalPrice.toLocaleString('uz-UZ')} so'm
                    </span>
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {product.inStock ? uz.productDetail.inStock : uz.productDetail.outOfStock}
              </p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mb-6 space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold">{uz.common.quantity}</label>
                <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full btn-primary flex items-center justify-center gap-2 py-3 text-lg disabled:opacity-50"
              >
                <ShoppingCart className="w-5 h-5" />
                {uz.common.addToCart}
              </button>

              <div className="flex gap-3">
                <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" />
                  Sevimli
                </button>
                <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Ulashish
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                ✓ Bepul yetkazib berish • ✓ 30 kunlik qaytarish • ✓ 1 yillik kafolat
              </p>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-l-4 border-primary">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full"></span>
              Texnik xususiyatlar
            </h2>
            <div className="space-y-4">
              {Object.entries(product.specs).map(([key, value]) => {
                const labels = {
                  'ram': 'RAM',
                  'storage': 'Xotira',
                  'battery': 'Batareya',
                  'camera': 'Kamera',
                  'display': 'Displey',
                  'processor': 'Protsessor'
                }
                return (
                  <div key={key} className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                    <span className="text-gray-600 dark:text-gray-400 font-semibold">{labels[key] || key}</span>
                    <span className="font-bold text-primary">{value}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-l-4 border-accent">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-1 bg-accent rounded-full"></span>
              Tavsif
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              {product.description}
            </p>
            <div className="space-y-3 bg-white dark:bg-gray-900 p-4 rounded-lg">
              <p className="text-sm"><strong>Brend:</strong> <span className="text-primary">{product.brand}</span></p>
              <p className="text-sm"><strong>Kategoriya:</strong> <span className="text-primary">{product.category}</span></p>
              <p className="text-sm"><strong>Zaxira:</strong> <span className={product.inStock ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{product.inStock ? 'Bor' : 'Yo\'q'}</span></p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="card p-6 mb-12">
          <h2 className="text-2xl font-bold mb-6">{uz.productDetail.reviews}</h2>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="pb-6 border-b border-gray-200 dark:border-gray-700 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold">Foydalanuvchi {i}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{uz.productDetail.verified}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Bu smartfon juda yaxshi! Kamera va batareya ajoyib. Tavsiya qilaman!
                </p>
              </div>
            ))}
          </div>
          <button className="btn-secondary w-full mt-6">
            {uz.productDetail.writeReview}
          </button>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">{uz.productDetail.relatedProducts}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
