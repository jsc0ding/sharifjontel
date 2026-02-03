import { Link } from 'react-router-dom'
import { ArrowLeft, Zap } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import uz from '../i18n/uz.json'

export default function Deals() {
  const dealsProducts = products.filter(p => {
    const discount = ((p.originalPrice - p.price) / p.originalPrice) * 100
    return discount > 15
  })

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="flex items-center gap-2 text-primary hover:text-blue-700 mb-8">
        <ArrowLeft className="w-4 h-4" />
        {uz.common.back}
      </Link>

      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-8 h-8 text-accent" />
          <h1 className="text-4xl font-bold">{uz.header.deals}</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Eng yaxshi chegirmalar va taklif qilingan mahsulotlar
        </p>
      </div>

      {dealsProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dealsProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Hozircha taklif yo'q
          </p>
        </div>
      )}
    </div>
  )
}
